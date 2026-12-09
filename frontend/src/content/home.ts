import type { Locale } from '@/i18n/config';

export interface HomeContent {
  meta: { title: string; description: string };
  hero: {
    badge: string;
    headline: string;
    subheadline: string;
    secondaryCta: string;
    bullets: string[];
    previewLabel: string;
  };
  how: { eyebrow: string; title: string; steps: Array<{ title: string; desc: string }> };
  gallery: { eyebrow: string; title: string; intro: string; cta: string };
  features: { eyebrow: string; title: string; items: Array<{ title: string; desc: string }> };
  ai: {
    badge: string;
    title: string;
    text: string;
    points: string[];
    before: string;
    beforeText: string;
    after: string;
    afterBullets: string[];
    link: string;
  };
  explore: { title: string; intro: string };
  faq: { eyebrow: string; title: string; items: Array<{ q: string; a: string }> };
  cta: { title: string; text: string };
}

export const HOME: Record<Locale, HomeContent> = {
  en: {
    meta: {
      title: 'Free Online CV Maker & AI Resume Builder',
      description:
        'Create a professional CV online for free. Pick an ATS-friendly template, improve your wording with AI, preview live and download a clean A4 PDF in minutes.',
    },
    hero: {
      badge: 'Free online CV maker',
      headline: 'Create a professional CV online — ready to download as PDF',
      subheadline:
        'Build a job-ready resume in minutes. Choose a template, tell your story with optional AI help, and export a crisp A4 PDF you can send to any employer.',
      secondaryCta: 'Explore CV templates',
      bullets: ['6 professional A4 templates', 'Live preview & autosave', 'English & Uzbek support'],
      previewLabel: 'Live template preview',
    },
    how: {
      eyebrow: 'How it works',
      title: 'From blank page to job-ready PDF in three steps',
      steps: [
        {
          title: 'Choose a template',
          desc: 'Pick from six distinct, recruiter-friendly layouts — from Executive and Modern to a pure single-column ATS Friendly design.',
        },
        {
          title: 'Tell your story',
          desc: 'Use the guided wizard or the split-screen editor with live preview, autosave, and optional AI phrasing assistance.',
        },
        {
          title: 'Export a crisp A4 PDF',
          desc: 'Download a print-safe, multi-page PDF with selectable text, and come back anytime to tailor a version for each role.',
        },
      ],
    },
    gallery: {
      eyebrow: 'CV templates',
      title: 'Six professional CV templates. One click to switch.',
      intro:
        'Every template shares the same CV data, so you can try Classic, Modern, Minimal, Executive, Creative or ATS Friendly without retyping a word.',
      cta: 'View full gallery',
    },
    features: {
      eyebrow: 'Features',
      title: 'Everything you need to write a strong CV',
      items: [
        {
          title: 'Instant template switching',
          desc: 'Switch between Classic, Modern, Minimal, Executive, Creative, and ATS Friendly without retyping.',
        },
        {
          title: 'Truthful AI writing tools',
          desc: 'Polish summaries, tighten bullet points, and suggest relevant skills without inventing experience you do not have.',
        },
        {
          title: 'Sharp A4 PDF export',
          desc: 'PDFs are rendered on the server with a real browser engine for clean page breaks, selectable text and print-safe margins.',
        },
        {
          title: 'Automatic cloud saving',
          desc: 'Every edit is saved to your account automatically, with undo/redo history and duplicate versions for each application.',
        },
        {
          title: 'Bilingual English / Uzbek',
          desc: 'Switch the interface language independently from your CV language and translate entries between English and Uzbek.',
        },
        {
          title: 'Fine-grained layout controls',
          desc: 'Customize accent colors, font pairings, section visibility, and section order in seconds.',
        },
      ],
    },
    ai: {
      badge: 'AI writing assistant',
      title: 'Write sharper bullet points without fabricating your career',
      text: 'The AI assistant rewrites the facts you provide into concise, recruiter-ready phrasing. Improve action verbs, summarize your background, or translate between Uzbek and English with one click.',
      points: [
        'AI keys stay strictly on the server — never exposed in the browser',
        'Never invents employers, dates, degrees, or metrics',
        'You review and accept every suggestion yourself',
      ],
      before: 'Before',
      beforeText:
        '“Worked on backend APIs and fixed database slowness. Also helped junior devs with code reviews.”',
      after: 'After AI action verbs & bullets',
      afterBullets: [
        'Optimized backend REST APIs and resolved PostgreSQL query bottlenecks.',
        'Mentored junior engineers through structured pull-request reviews.',
      ],
      link: 'Learn more about the AI resume builder',
    },
    explore: {
      title: 'Start where it makes sense for you',
      intro: 'Not sure where to begin? These pages explain each part of the CV maker in more detail.',
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Frequently asked questions',
      items: [
        {
          q: 'Is the CV maker really free?',
          a: 'Yes. You can create an account, build as many CVs as you need, switch templates and download your CV as a PDF without paying.',
        },
        {
          q: 'Are the resume templates ATS-friendly?',
          a: 'All templates export real, selectable text rather than images, with standard section headings. For portals that rely heavily on automated parsing, the ATS Friendly template uses a strict single-column structure with no decorative elements.',
        },
        {
          q: 'Can I switch templates after writing my CV?',
          a: 'Yes. All six templates share the same structured CV data model, so you can switch layouts, accent colors, and typography at any time without losing a single word.',
        },
        {
          q: 'How does the AI writing assistant work?',
          a: 'You can generate a professional summary, refine work experience descriptions, turn notes into achievement bullet points, get skill suggestions and translate between Uzbek and English. The assistant only rephrases the information you give it — it does not invent credentials.',
        },
        {
          q: 'Can I create a CV in Uzbek?',
          a: 'Yes. Each CV has its own content language, so section headings such as “Ish tajribasi” and “Ta’lim” appear in Uzbek, while the interface can stay in English — or the other way round.',
        },
        {
          q: 'What format are exported resumes in?',
          a: 'Resumes are exported as print-ready A4 PDF documents with sharp typography, accurate page breaks, and selectable text.',
        },
      ],
    },
    cta: {
      title: 'Ready to build a CV you are proud to send?',
      text: 'Create your free account in seconds and start editing immediately.',
    },
  },
  uz: {
    meta: {
      title: 'Bepul onlayn CV yaratish — AI rezyume konstruktori',
      description:
        'Professional CV’ni onlayn va bepul yarating. Shablon tanlang, matnni AI yordamida yaxshilang, natijani jonli ko‘ring va bir necha daqiqada A4 PDF yuklab oling.',
    },
    hero: {
      badge: 'Bepul onlayn CV yaratish',
      headline: 'Professional CV’ni onlayn yarating va PDF formatda yuklab oling',
      subheadline:
        'Bir necha daqiqada ishga tayyor rezyume tuzing. Shablonni tanlang, tajribangizni yozing, kerak bo‘lsa AI yordamidan foydalaning va istalgan ish beruvchiga yuborish mumkin bo‘lgan A4 PDF oling.',
      secondaryCta: 'CV shablonlarini ko‘rish',
      bullets: ['6 ta professional A4 shablon', 'Jonli ko‘rinish va avtosaqlash', 'O‘zbek va ingliz tillari'],
      previewLabel: 'Shablonning jonli ko‘rinishi',
    },
    how: {
      eyebrow: 'Qanday ishlaydi',
      title: 'Bo‘sh sahifadan tayyor PDF’gacha — uch qadam',
      steps: [
        {
          title: 'Shablon tanlang',
          desc: 'Oltita professional dizayndan birini tanlang: Executive va Modern’dan tortib, bir ustunli ATS Friendly shablonigacha.',
        },
        {
          title: 'Tajribangizni yozing',
          desc: 'Bosqichma-bosqich yordamchi yoki jonli ko‘rinishli muharrirdan foydalaning. O‘zgarishlar avtomatik saqlanadi, AI esa so‘zlarni silliqlashga yordam beradi.',
        },
        {
          title: 'A4 PDF yuklab oling',
          desc: 'Matni belgilanadigan, chop etishga tayyor ko‘p sahifali PDF oling va har bir vakansiya uchun alohida versiya tayyorlang.',
        },
      ],
    },
    gallery: {
      eyebrow: 'CV shablonlari',
      title: 'Oltita professional CV shabloni. Bir bosishda almashtiring.',
      intro:
        'Barcha shablonlar bir xil ma’lumotdan foydalanadi: Classic, Modern, Minimal, Executive, Creative yoki ATS Friendly’ni qayta yozmasdan sinab ko‘ring.',
      cta: 'Barcha shablonlar',
    },
    features: {
      eyebrow: 'Imkoniyatlar',
      title: 'Kuchli CV yozish uchun kerak bo‘lgan hamma narsa',
      items: [
        {
          title: 'Shablonni bir zumda almashtirish',
          desc: 'Classic, Modern, Minimal, Executive, Creative va ATS Friendly shablonlari orasida matnni qayta yozmasdan o‘ting.',
        },
        {
          title: 'Halol AI yozish vositalari',
          desc: 'Xulosani silliqlang, ish tajribasi bandlarini aniqroq qiling va mos ko‘nikmalar taklifini oling — yo‘q tajriba qo‘shilmaydi.',
        },
        {
          title: 'Sifatli A4 PDF eksport',
          desc: 'PDF serverda haqiqiy brauzer dvigateli orqali yaratiladi: sahifalar to‘g‘ri bo‘linadi, matn belgilanadi, chetlar chop etishga mos.',
        },
        {
          title: 'Avtomatik saqlash',
          desc: 'Har bir o‘zgarish hisobingizga avtomatik saqlanadi. Bekor qilish/qaytarish tarixi va har bir ariza uchun nusxa yaratish mavjud.',
        },
        {
          title: 'Ikki tilli: o‘zbek / ingliz',
          desc: 'Interfeys tilini CV tilidan alohida tanlang va yozuvlarni o‘zbek va ingliz tillari orasida tarjima qiling.',
        },
        {
          title: 'Dizaynni nozik sozlash',
          desc: 'Asosiy rang, shriftlar, bo‘limlarning ko‘rinishi va tartibini bir necha soniyada o‘zgartiring.',
        },
      ],
    },
    ai: {
      badge: 'AI yozish yordamchisi',
      title: 'Tajribangizni o‘ylab topmasdan, aniqroq yozing',
      text: 'AI yordamchi siz kiritgan faktlarni ish beruvchi uchun qisqa va tushunarli ifodalarga aylantiradi. Fe’llarni kuchaytiring, kasbiy xulosa yozing yoki matnni o‘zbek va ingliz tillari orasida bir bosishda tarjima qiling.',
      points: [
        'AI kalitlari faqat serverda saqlanadi, brauzerga chiqmaydi',
        'Ish joyi, sana, diplom yoki raqamlarni o‘ylab topmaydi',
        'Har bir taklifni o‘zingiz ko‘rib chiqib qabul qilasiz',
      ],
      before: 'Oldin',
      beforeText:
        '“Backend API ustida ishladim, bazadagi sekinlikni tuzatdim. Yosh dasturchilarga code review’da yordam berdim.”',
      after: 'AI’dan keyin: aniq fe’llar va bandlar',
      afterBullets: [
        'Backend REST API’larni optimallashtirdim va PostgreSQL so‘rovlaridagi sekinlashuvlarni bartaraf etdim.',
        'Pull request review’lari orqali yosh dasturchilarga murabbiylik qildim.',
      ],
      link: 'AI rezyume konstruktori haqida batafsil',
    },
    explore: {
      title: 'O‘zingizga qulay joydan boshlang',
      intro: 'Qayerdan boshlashni bilmayapsizmi? Quyidagi sahifalar CV yaratish jarayonining har bir qismini batafsil tushuntiradi.',
    },
    faq: {
      eyebrow: 'Savollar',
      title: 'Ko‘p beriladigan savollar',
      items: [
        {
          q: 'CV yaratish haqiqatan bepulmi?',
          a: 'Ha. Ro‘yxatdan o‘tib, kerakli miqdorda CV yaratishingiz, shablonlarni almashtirishingiz va CV’ni PDF formatda to‘lovsiz yuklab olishingiz mumkin.',
        },
        {
          q: 'Shablonlar ATS tizimlariga mosmi?',
          a: 'Barcha shablonlar rasm emas, belgilanadigan haqiqiy matn va standart bo‘lim sarlavhalari bilan eksport qilinadi. Avtomatik tahlilga ko‘p tayanadigan portallar uchun ATS Friendly shabloni bezaksiz, qat’iy bir ustunli tuzilishga ega.',
        },
        {
          q: 'Yozib bo‘lgach shablonni almashtirsa bo‘ladimi?',
          a: 'Ha. Oltita shablon ham bir xil ma’lumot modelidan foydalanadi, shuning uchun dizayn, rang va shriftni istalgan vaqtda bitta so‘zni ham yo‘qotmasdan almashtirasiz.',
        },
        {
          q: 'AI yordamchi qanday ishlaydi?',
          a: 'U kasbiy xulosa yozish, ish tajribasi tavsifini yaxshilash, qoralamani natijaga yo‘naltirilgan bandlarga aylantirish, ko‘nikmalar taklif qilish va o‘zbek–ingliz tarjimasida yordam beradi. Yordamchi faqat siz bergan ma’lumotni qayta ifodalaydi — yangi faktlarni o‘ylab topmaydi.',
        },
        {
          q: 'CV’ni o‘zbek tilida yaratsa bo‘ladimi?',
          a: 'Ha. Har bir CV’ning o‘z mazmun tili bor: “Ish tajribasi”, “Ta’lim” kabi sarlavhalar o‘zbekcha chiqadi, interfeys esa ingliz tilida qolishi mumkin — yoki aksincha.',
        },
        {
          q: 'CV qaysi formatda yuklab olinadi?',
          a: 'CV aniq shriftlar, to‘g‘ri sahifa bo‘linishi va belgilanadigan matnga ega, chop etishga tayyor A4 PDF hujjat sifatida yuklab olinadi.',
        },
      ],
    },
    cta: {
      title: 'Yuborishdan uyalmaydigan CV yaratishga tayyormisiz?',
      text: 'Bir necha soniyada bepul hisob oching va darhol tahrirlashni boshlang.',
    },
  },
};
