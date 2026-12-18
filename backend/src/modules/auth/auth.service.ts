import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import { prisma } from '../../lib/prisma';
import { env } from '../../config/env';
import { ConflictError, UnauthorizedError, BadRequestError } from '../../utils/errors';
import type { RegisterInput, LoginInput } from '@resumeflow/shared';

const BCRYPT_ROUNDS = env.isTest ? 4 : 12;

export async function registerUser(input: RegisterInput) {
  const email = input.email.toLowerCase().trim();
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    throw new ConflictError('An account with this email already exists');
  }

  const passwordHash = await bcrypt.hash(input.password, BCRYPT_ROUNDS);

  const user = await prisma.user.create({
    data: {
      fullName: input.fullName.trim(),
      email,
      passwordHash,
      subscription: {
        create: {
          plan: 'FREE',
          status: 'ACTIVE',
        },
      },
    },
    select: {
      id: true,
      fullName: true,
      email: true,
      preferredLocale: true,
      createdAt: true,
    },
  });

  return user;
}

export async function authenticateUser(input: LoginInput) {
  const email = input.email.toLowerCase().trim();
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    throw new UnauthorizedError('Invalid email or password');
  }

  if (!user.passwordHash) {
    throw new UnauthorizedError('This account uses Google Sign-In. Please continue with Google.');
  }

  const valid = await bcrypt.compare(input.password, user.passwordHash);
  if (!valid) {
    throw new UnauthorizedError('Invalid email or password');
  }

  return {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    preferredLocale: user.preferredLocale,
    createdAt: user.createdAt,
  };
}

export async function findOrCreateGoogleUser(profile: {
  googleId: string;
  email: string;
  fullName: string;
  avatarUrl?: string;
}) {
  const email = profile.email.toLowerCase().trim();

  const existing = await prisma.user.findFirst({
    where: {
      OR: [{ googleId: profile.googleId }, { email }],
    },
  });

  if (existing) {
    const updated = await prisma.user.update({
      where: { id: existing.id },
      data: {
        ...(existing.googleId ? {} : { googleId: profile.googleId }),
        ...(profile.avatarUrl && !existing.avatarUrl ? { avatarUrl: profile.avatarUrl } : {}),
      },
      select: {
        id: true,
        fullName: true,
        email: true,
        preferredLocale: true,
        createdAt: true,
      },
    });
    return updated;
  }

  return prisma.user.create({
    data: {
      fullName: profile.fullName.trim(),
      email,
      googleId: profile.googleId,
      avatarUrl: profile.avatarUrl ?? null,
      passwordHash: null,
      subscription: {
        create: {
          plan: 'FREE',
          status: 'ACTIVE',
        },
      },
    },
    select: {
      id: true,
      fullName: true,
      email: true,
      preferredLocale: true,
      createdAt: true,
    },
  });
}

export async function requestPasswordReset(emailInput: string) {
  const email = emailInput.toLowerCase().trim();
  const user = await prisma.user.findUnique({ where: { email } });

  // Always return success to prevent email enumeration
  if (!user) {
    return { resetToken: null as string | null };
  }

  const rawToken = crypto.randomBytes(32).toString('hex');
  const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');
  const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

  await prisma.passwordResetToken.create({
    data: {
      userId: user.id,
      tokenHash,
      expiresAt,
    },
  });

  return { resetToken: rawToken };
}

export async function resetPasswordWithToken(rawToken: string, newPassword: string) {
  const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');
  const record = await prisma.passwordResetToken.findUnique({
    where: { tokenHash },
  });

  if (!record || record.usedAt || record.expiresAt < new Date()) {
    throw new BadRequestError('Password reset token is invalid or has expired');
  }

  const passwordHash = await bcrypt.hash(newPassword, BCRYPT_ROUNDS);

  await prisma.$transaction([
    prisma.user.update({
      where: { id: record.userId },
      data: { passwordHash },
    }),
    prisma.passwordResetToken.update({
      where: { id: record.id },
      data: { usedAt: new Date() },
    }),
  ]);
}
