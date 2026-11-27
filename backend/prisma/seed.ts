import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { TEMPLATES } from '@resumeflow/shared';

const prisma = new PrismaClient();

async function main() {
  for (const tpl of TEMPLATES) {
    await prisma.template.upsert({
      where: { id: tpl.id },
      update: {
        name: tpl.name,
        tagline: tpl.tagline,
        description: tpl.description,
        category: tpl.category,
        defaultAccent: tpl.defaultAccent,
        atsScore: tpl.atsScore,
      },
      create: {
        id: tpl.id,
        name: tpl.name,
        tagline: tpl.tagline,
        description: tpl.description,
        category: tpl.category,
        defaultAccent: tpl.defaultAccent,
        atsScore: tpl.atsScore,
        isPremium: false,
      },
    });
  }
  console.log(`Seeded ${TEMPLATES.length} templates.`);
}

main()
  .catch((err) => {
    console.error('Seed failed:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
