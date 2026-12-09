import type { TemplateId } from '@resumeflow/shared';
import type { Locale } from '@/i18n/config';
import type { GuideSlug } from './guides';

/**
 * Feature landing pages. Each targets one distinct search intent to avoid cannibalization:
 *   /free-cv-maker       → "free CV maker", "bepul CV yaratish"     (cost / no-strings intent)
 *   /ai-resume-builder   → "AI resume builder", "AI CV generator"   (AI-assistance intent)
 *   /ats-resume-builder  → "ATS resume builder"                     (ATS-compatibility intent)
 * The homepage targets the broad "online CV maker / resume builder" intent and
 * /templates targets "CV templates / resume templates", so no separate pages exist for those.
 */
export const LANDING_SLUGS = ['free-cv-maker', 'ai-resume-builder', 'ats-resume-builder'] as const;
export type LandingSlug = (typeof LANDING_SLUGS)[number];

export interface LandingCopy {
  metaTitle: string;
  metaDescription: string;
  /** Short label used in navigation, footer and cross-links. */
  navLabel: string;
  badge: string;
  h1: string;
  intro: string;
  highlights: Array<{ title: string; text: string }>;
  sections: Array<{ heading: string; paragraphs?: string[]; bullets?: string[] }>;
  steps: { heading: string; items: string[] };
  faqs: Array<{ q: string; a: string }>;
  ctaTitle: string;
  ctaText: string;
}

export interface LandingEntry {
  slug: LandingSlug;
  updated: string;
  templates: TemplateId[];
  guides: GuideSlug[];
  copy: Record<Locale, LandingCopy>;
}

export const LANDING_PAGES: Record<LandingSlug, LandingEntry> = {
  'free-cv-maker': {
    slug: 'free-cv-maker',
    updated: '2026-11-27',
    templates: ['classic', 'modern', 'ats'],
    guides: ['how-to-write-a-cv-with-no-experience', 'how-to-write-a-professional-summary'],
    copy: {
      en: {
        metaTitle: 'Free CV Maker — Create & Download Your CV as PDF',
        metaDescription:
          'Make a professional CV for free: six templates, live preview, autosave and PDF download with no watermark. Create your CV online in English or Uzbek.',
        navLabel: 'Free CV maker',
        badge: 'Free CV maker',
        h1: 'Free CV maker — create a professional CV and download it as PDF',
        intro:
          'Everything you need to write, design and download a job-ready CV, without a trial period or a paywall at the download button.',
        highlights: [
          { title: 'Free PDF download', text: 'Export clean A4 PDFs with selectable text and no watermark.' },
          { title: 'All six templates', text: 'Classic, Modern, Minimal, Executive, Creative and ATS Friendly.' },
          { title: 'Unlimited edits', text: 'Every change is saved to your account automatically.' },
        ],
        sections: [
          {
            heading: 'What you get for free',
            bullets: [
              'A guided wizard and a split-screen editor with live preview',
              'Six professional A4 templates you can switch between at any time',
              'Accent colors, fonts, section order and section visibility controls',
              'Multiple CVs and duplicate versions for different applications',
              'CVs in English or Uzbek, with section headings in the selected language',
              'Print-ready A4 PDF export',
            ],
          },
          {
            heading: 'Why a free CV maker instead of a blank document?',
            paragraphs: [
              'Word processors make it easy to type but hard to keep a CV consistent: spacing drifts, bullet points misalign and a two-page CV breaks in awkward places. A CV maker separates your content from the layout, so the design stays consistent no matter how much you write.',
              'Because your content is stored as structured data, you can also try a completely different template in one click — useful when one employer expects a conservative CV and another a modern one.',
            ],
          },
          {
            heading: 'Is it really free?',
            paragraphs: [
              'Yes. Creating an account, building CVs, switching templates and downloading PDFs does not require payment. We only ask you to sign up so your CVs can be saved securely and you can come back to edit them later.',
            ],
          },
        ],
        steps: {
          heading: 'How to make your CV for free',
          items: [
            'Create a free account with your name and email.',
            'Pick a template — you can change it later without losing anything.',
            'Fill in your experience, education and skills while the preview updates live.',
            'Download your CV as a PDF and send it with your application.',
          ],
        },
        faqs: [
          {
            q: 'Do I need a credit card?',
            a: 'No. Registration only asks for your name, email and a password.',
          },
          {
            q: 'Will my CV have a watermark or logo?',
            a: 'No. The exported PDF contains only your CV.',
          },
          {
            q: 'Can I make more than one CV?',
            a: 'Yes. You can create several CVs and duplicate an existing one to tailor it for a specific job.',
          },
        ],
        ctaTitle: 'Create your free CV now',
        ctaText: 'Sign up in seconds and start with any template.',
      },
      uz: {
        metaTitle: 'Bepul CV yaratish — onlayn tuzing, PDF yuklang',
        metaDescription:
          'Professional CV’ni bepul yarating: oltita shablon, jonli ko‘rinish, avtosaqlash va suv belgisisiz PDF yuklab olish. CV’ni o‘zbek yoki ingliz tilida onlayn tayyorlang.',
        navLabel: 'Bepul CV yaratish',
        badge: 'Bepul CV yaratish',
        h1: 'Bepul CV yaratish — professional CV tuzing va PDF formatda yuklab oling',
        intro:
          'Ishga tayyor CV yozish, bezash va yuklab olish uchun kerak bo‘lgan hamma narsa — sinov muddati ham, yuklab olish tugmasidagi to‘lov ham yo‘q.',
        highlights: [
          { title: 'Bepul PDF yuklab olish', text: 'Matni belgilanadigan, suv belgisisiz toza A4 PDF.' },
          { title: 'Oltita shablonning hammasi', text: 'Classic, Modern, Minimal, Executive, Creative va ATS Friendly.' },
          { title: 'Cheksiz tahrirlash', text: 'Har bir o‘zgarish hisobingizga avtomatik saqlanadi.' },
        ],
        sections: [
          {
            heading: 'Bepul nimalarga ega bo‘lasiz',
            bullets: [
              'Bosqichma-bosqich yordamchi va jonli ko‘rinishli muharrir',
              'Istalgan vaqtda almashtirish mumkin bo‘lgan oltita professional A4 shablon',
              'Rang, shrift, bo‘limlar tartibi va ko‘rinishini sozlash',
              'Turli arizalar uchun bir nechta CV va nusxalar',
              'O‘zbek yoki ingliz tilidagi CV — sarlavhalar tanlangan tilda chiqadi',
              'Chop etishga tayyor A4 PDF eksport',
            ],
          },
          {
            heading: 'Nega bo‘sh hujjat emas, CV yaratish xizmati?',
            paragraphs: [
              'Matn muharririda yozish oson, lekin CV’ni bir xil ko‘rinishda saqlash qiyin: oraliqlar siljiydi, bandlar tekislanmaydi, ikki sahifali CV noqulay joyda bo‘linadi. CV yaratish xizmati mazmunni dizayndan ajratadi, shuning uchun qancha yozmang, ko‘rinish bir xil qoladi.',
              'Ma’lumotlaringiz tuzilgan holda saqlangani uchun butunlay boshqa shablonni bir bosishda sinab ko‘rishingiz mumkin — bir ish beruvchi rasmiy, boshqasi zamonaviy CV kutganda bu juda qulay.',
            ],
          },
          {
            heading: 'Haqiqatan ham bepulmi?',
            paragraphs: [
              'Ha. Hisob ochish, CV yaratish, shablonlarni almashtirish va PDF yuklab olish to‘lov talab qilmaydi. Ro‘yxatdan o‘tishni faqat CV’laringiz xavfsiz saqlanishi va keyinroq qaytib tahrirlashingiz uchun so‘raymiz.',
            ],
          },
        ],
        steps: {
          heading: 'CV’ni bepul qanday yaratish mumkin',
          items: [
            'Ism va email bilan bepul hisob oching.',
            'Shablonni tanlang — keyinroq hech narsani yo‘qotmasdan almashtirishingiz mumkin.',
            'Tajriba, ta’lim va ko‘nikmalarni kiriting, ko‘rinish darhol yangilanadi.',
            'CV’ni PDF formatda yuklab oling va arizangizga ilova qiling.',
          ],
        },
        faqs: [
          {
            q: 'Bank kartasi kerakmi?',
            a: 'Yo‘q. Ro‘yxatdan o‘tishda faqat ism, email va parol so‘raladi.',
          },
          {
            q: 'CV’da suv belgisi yoki logotip bo‘ladimi?',
            a: 'Yo‘q. Eksport qilingan PDF faqat sizning CV’ingizdan iborat.',
          },
          {
            q: 'Bir nechta CV yaratsa bo‘ladimi?',
            a: 'Ha. Bir nechta CV yaratishingiz va mavjudini nusxalab, muayyan vakansiyaga moslashingiz mumkin.',
          },
        ],
        ctaTitle: 'Bepul CV’ingizni hoziroq yarating',
        ctaText: 'Bir necha soniyada ro‘yxatdan o‘ting va istalgan shablondan boshlang.',
      },
    },
  },
  'ai-resume-builder': {
    slug: 'ai-resume-builder',
    updated: '2026-11-27',
    templates: ['modern', 'executive', 'creative'],
    guides: ['how-to-write-a-professional-summary', 'how-to-make-an-ats-friendly-resume'],
    copy: {
      en: {
        metaTitle: 'AI Resume Builder — Write a Better CV with AI',
        metaDescription:
          'Use AI to write a professional summary, improve work experience, generate achievement bullet points, suggest skills and translate your CV between English and Uzbek.',
        navLabel: 'AI resume builder',
        badge: 'AI resume builder',
        h1: 'AI resume builder that improves your words, not your history',
        intro:
          'Get help with the hardest part of a CV — the writing — while staying in control of every fact on the page.',
        highlights: [
          { title: 'Professional summary', text: 'Generate a summary from your CV, improve an existing one or change its tone.' },
          { title: 'Achievement bullets', text: 'Turn rough notes into concise, action-led bullet points.' },
          { title: 'English ⇄ Uzbek', text: 'Translate entries between Uzbek and English with one click.' },
        ],
        sections: [
          {
            heading: 'What the AI assistant can do',
            bullets: [
              'Write a professional summary based on the experience and skills already in your CV',
              'Improve an existing summary, or rewrite it in a professional, confident, concise or executive tone',
              'Rewrite a work experience description so it is clearer and more results-focused',
              'Generate achievement-oriented bullet points from your notes',
              'Suggest relevant skills for your target role',
              'Translate text between English and Uzbek',
            ],
          },
          {
            heading: 'What it will not do',
            paragraphs: [
              'The assistant is instructed to work only with the information you provide. It does not invent employers, job titles, dates, degrees or numbers. Every suggestion is shown to you first, and nothing is added to your CV until you accept it.',
              'That matters: recruiters check details in interviews and reference calls, and an impressive-sounding CV that you cannot back up does more harm than good.',
            ],
          },
          {
            heading: 'How your data is handled',
            paragraphs: [
              'AI requests are made from our server, so API keys are never exposed in your browser. Only the text needed for the action you click — for example the description you want to improve — is sent to the AI provider to generate a suggestion.',
            ],
          },
        ],
        steps: {
          heading: 'How to use AI on your resume',
          items: [
            'Add your experience and skills in the editor, even as rough notes.',
            'Open the AI tools next to the summary or an experience entry.',
            'Choose an action — generate, improve, change tone, create bullets or translate.',
            'Review the suggestion, edit it so it sounds like you, and accept it.',
          ],
        },
        faqs: [
          {
            q: 'Will recruiters know my CV was written with AI?',
            a: 'A CV that is accurate and specific reads as yours. Use the suggestions as a draft, add concrete details only you know, and edit the wording to match how you speak.',
          },
          {
            q: 'Can the AI write my whole CV from scratch?',
            a: 'No, by design. It needs your real experience as input. That keeps your CV truthful and the suggestions relevant.',
          },
          {
            q: 'Does AI help with Uzbek CVs?',
            a: 'Yes. You can generate and improve text in Uzbek and translate entries between Uzbek and English.',
          },
        ],
        ctaTitle: 'Try the AI writing assistant',
        ctaText: 'Create a free account and improve your first summary in a minute.',
      },
      uz: {
        metaTitle: 'AI rezyume konstruktori — CV’ni AI bilan yozing',
        metaDescription:
          'AI yordamida kasbiy xulosa yozing, ish tajribasini yaxshilang, natijaga yo‘naltirilgan bandlar yarating va CV’ni o‘zbek–ingliz tillariga tarjima qiling.',
        navLabel: 'AI rezyume konstruktori',
        badge: 'AI rezyume konstruktori',
        h1: 'Tarixingizni emas, so‘zlaringizni yaxshilaydigan AI rezyume konstruktori',
        intro:
          'CV’ning eng qiyin qismi — yozishda yordam oling va sahifadagi har bir fakt ustidan nazoratni saqlang.',
        highlights: [
          { title: 'Kasbiy xulosa', text: 'CV’ingiz asosida xulosa yarating, mavjudini yaxshilang yoki ohangini o‘zgartiring.' },
          { title: 'Natijaga yo‘naltirilgan bandlar', text: 'Qoralama yozuvlarni ixcham, harakatga asoslangan bandlarga aylantiring.' },
          { title: 'O‘zbek ⇄ ingliz', text: 'Yozuvlarni bir bosishda o‘zbek va ingliz tillari orasida tarjima qiling.' },
        ],
        sections: [
          {
            heading: 'AI yordamchi nimalarni qila oladi',
            bullets: [
              'CV’ingizdagi mavjud tajriba va ko‘nikmalar asosida kasbiy xulosa yozish',
              'Mavjud xulosani yaxshilash yoki uni professional, ishonchli, ixcham yoki rahbarona ohangda qayta yozish',
              'Ish tajribasi tavsifini aniqroq va natijaga yo‘naltirilgan qilib qayta yozish',
              'Yozuvlaringizdan yutuqlarga yo‘naltirilgan bandlar yaratish',
              'Maqsadli lavozimingizga mos ko‘nikmalar taklif qilish',
              'Matnni o‘zbek va ingliz tillari orasida tarjima qilish',
            ],
          },
          {
            heading: 'U nimani qilmaydi',
            paragraphs: [
              'Yordamchi faqat siz bergan ma’lumot bilan ishlashga yo‘naltirilgan. U ish joyi, lavozim, sana, diplom yoki raqamlarni o‘ylab topmaydi. Har bir taklif avval sizga ko‘rsatiladi va siz qabul qilmaguningizcha CV’ga hech narsa qo‘shilmaydi.',
              'Bu muhim: rekruterlar tafsilotlarni suhbatda va tavsiyanomalar orqali tekshiradi, siz isbotlay olmaydigan “ta’sirli” CV esa foydadan ko‘ra ko‘proq zarar keltiradi.',
            ],
          },
          {
            heading: 'Ma’lumotlaringiz qanday ishlanadi',
            paragraphs: [
              'AI so‘rovlari serverimizdan yuboriladi, shuning uchun API kalitlari brauzeringizda hech qachon ko‘rinmaydi. AI provayderiga faqat siz bosgan amal uchun kerakli matn — masalan, yaxshilamoqchi bo‘lgan tavsifingiz — taklif yaratish uchun yuboriladi.',
            ],
          },
        ],
        steps: {
          heading: 'Rezyumeda AI’dan qanday foydalanish',
          items: [
            'Muharrirga tajriba va ko‘nikmalaringizni qoralama holida bo‘lsa ham kiriting.',
            'Xulosa yoki ish tajribasi yozuvi yonidagi AI vositalarini oching.',
            'Amalni tanlang — yaratish, yaxshilash, ohangni o‘zgartirish, bandlar yaratish yoki tarjima.',
            'Taklifni ko‘rib chiqing, o‘zingizga xos qilib tahrirlang va qabul qiling.',
          ],
        },
        faqs: [
          {
            q: 'Rekruter CV AI bilan yozilganini bilib qoladimi?',
            a: 'Aniq va tafsilotli CV sizniki bo‘lib o‘qiladi. Takliflarni qoralama sifatida ishlating, faqat o‘zingiz biladigan aniq tafsilotlarni qo‘shing va so‘zlarni o‘z uslubingizga moslang.',
          },
          {
            q: 'AI butun CV’ni noldan yoza oladimi?',
            a: 'Yo‘q, bu ataylab shunday. Unga haqiqiy tajribangiz kerak. Bu CV’ingizni haqqoniy, takliflarni esa dolzarb saqlaydi.',
          },
          {
            q: 'AI o‘zbekcha CV’larda yordam beradimi?',
            a: 'Ha. Matnni o‘zbek tilida yaratish va yaxshilash hamda yozuvlarni o‘zbek va ingliz tillari orasida tarjima qilish mumkin.',
          },
        ],
        ctaTitle: 'AI yozish yordamchisini sinab ko‘ring',
        ctaText: 'Bepul hisob oching va birinchi xulosangizni bir daqiqada yaxshilang.',
      },
    },
  },
  'ats-resume-builder': {
    slug: 'ats-resume-builder',
    updated: '2026-11-27',
    templates: ['ats', 'classic', 'minimal'],
    guides: ['how-to-make-an-ats-friendly-resume', 'how-to-write-a-professional-summary'],
    copy: {
      en: {
        metaTitle: 'ATS Resume Builder — Create an ATS-Friendly CV',
        metaDescription:
          'Build an ATS-friendly resume with standard headings, a single-column layout and text-based PDF export. Free online ATS resume builder with a dedicated ATS template.',
        navLabel: 'ATS resume builder',
        badge: 'ATS resume builder',
        h1: 'ATS resume builder — create a CV that application systems can read',
        intro:
          'Formatting that parsers handle reliably, so recruiters find your CV when they search — and like what they see when they open it.',
        highlights: [
          { title: 'Text-based PDF', text: 'Every export contains real, selectable text — never an image.' },
          { title: 'Standard headings', text: 'Sections use the names systems expect, in English or Uzbek.' },
          { title: 'Dedicated ATS template', text: 'A strict single-column layout with no graphics.' },
        ],
        sections: [
          {
            heading: 'How ResumeFlow keeps your CV ATS-friendly',
            bullets: [
              'PDFs are rendered as real text, so applicant tracking systems can extract every word',
              'Section headings follow standard naming: Professional Summary, Work Experience, Education, Skills',
              'Contact details are plain text at the top of the page — not hidden in icons or images',
              'The ATS Friendly template uses one column, black text and no decorative elements',
              'Switch any CV to the ATS layout in one click, without retyping',
            ],
          },
          {
            heading: 'Formatting is only half of it',
            paragraphs: [
              'An ATS-friendly layout makes sure your CV is read correctly. Whether a recruiter finds it depends on the content: the job titles, skills and tools you mention. Mirror the wording of the job description where it honestly describes your experience, and use key skills inside your bullet points, not only in a list.',
              'No builder can guarantee that you pass a particular employer’s screening — be cautious of any tool that promises a “100% ATS score”. What a good builder can do is remove formatting problems so your experience gets a fair reading.',
            ],
          },
        ],
        steps: {
          heading: 'How to build an ATS-friendly resume',
          items: [
            'Start with the ATS Friendly template (or any template, and switch later).',
            'Keep the standard section names and use one date format throughout.',
            'Add the key skills from the job description that match your real experience.',
            'Download the PDF and run a quick copy-paste test to check the text order.',
          ],
        },
        faqs: [
          {
            q: 'Are the other templates ATS-friendly too?',
            a: 'All templates export real text with standard headings. Single-column templates (Classic, Minimal, Executive, Creative, ATS Friendly) are the safest; the two-column Modern template works with most modern systems.',
          },
          {
            q: 'Should I send a PDF or a Word file?',
            a: 'Text-based PDFs are handled well by modern systems. If a job posting explicitly asks for another format, follow that instruction.',
          },
          {
            q: 'Can I see an ATS score for my resume?',
            a: 'ResumeFlow does not show a score, because each employer’s system and search criteria differ. Our ATS guide explains the factors that actually matter.',
          },
        ],
        ctaTitle: 'Build your ATS-friendly resume',
        ctaText: 'Start free with the ATS Friendly template.',
      },
      uz: {
        metaTitle: 'ATS rezyume konstruktori — ATS’ga mos CV yarating',
        metaDescription:
          'Standart sarlavhalar, bir ustunli dizayn va matnli PDF eksport bilan ATS’ga mos rezyume yarating. Maxsus ATS shabloniga ega bepul onlayn konstruktor.',
        navLabel: 'ATS rezyume konstruktori',
        badge: 'ATS rezyume konstruktori',
        h1: 'ATS rezyume konstruktori — ariza tizimlari o‘qiy oladigan CV yarating',
        intro:
          'Tizimlar ishonchli o‘qiydigan formatlash: rekruter qidirganda CV’ingizni topadi, ochganda esa yoqtiradi.',
        highlights: [
          { title: 'Matnli PDF', text: 'Har bir eksport belgilanadigan haqiqiy matndan iborat — hech qachon rasm emas.' },
          { title: 'Standart sarlavhalar', text: 'Bo‘limlar tizimlar kutgan nomlarda, o‘zbek yoki ingliz tilida.' },
          { title: 'Maxsus ATS shabloni', text: 'Grafikasiz, qat’iy bir ustunli dizayn.' },
        ],
        sections: [
          {
            heading: 'ResumeFlow CV’ingizni qanday qilib ATS’ga mos saqlaydi',
            bullets: [
              'PDF haqiqiy matn sifatida yaratiladi, shuning uchun ATS har bir so‘zni ajratib oladi',
              'Bo‘lim sarlavhalari standart: Kasbiy xulosa, Ish tajribasi, Ta’lim, Ko‘nikmalar',
              'Kontaktlar sahifa yuqorisida oddiy matn — belgi yoki rasm ichida yashirilmagan',
              'ATS Friendly shabloni bitta ustun, qora matn va bezaksiz elementlardan foydalanadi',
              'Istalgan CV’ni qayta yozmasdan bir bosishda ATS dizayniga o‘tkazing',
            ],
          },
          {
            heading: 'Formatlash — ishning yarmi xolos',
            paragraphs: [
              'ATS’ga mos dizayn CV’ingiz to‘g‘ri o‘qilishini ta’minlaydi. Rekruter uni topishi esa mazmunga bog‘liq: siz yozgan lavozimlar, ko‘nikmalar va vositalar. Vakansiyadagi iboralarni tajribangizni to‘g‘ri tasvirlagan joylarda takrorlang va asosiy ko‘nikmalarni faqat ro‘yxatda emas, bandlar ichida ham ishlating.',
              'Hech bir konstruktor muayyan ish beruvchining saralashidan o‘tishingizni kafolatlay olmaydi — “100% ATS balli”ni va’da qiladigan vositalardan ehtiyot bo‘ling. Yaxshi konstruktor esa formatlash muammolarini bartaraf etib, tajribangiz adolatli o‘qilishiga yordam beradi.',
            ],
          },
        ],
        steps: {
          heading: 'ATS’ga mos rezyume qanday yaratiladi',
          items: [
            'ATS Friendly shablonidan boshlang (yoki istalganidan boshlab, keyin almashtiring).',
            'Standart bo‘lim nomlarini saqlang va butun CV bo‘yicha bitta sana formatidan foydalaning.',
            'Vakansiyadagi va haqiqiy tajribangizga mos asosiy ko‘nikmalarni qo‘shing.',
            'PDF’ni yuklab oling va matn tartibini tekshirish uchun “nusxalab qo‘yish” testini o‘tkazing.',
          ],
        },
        faqs: [
          {
            q: 'Boshqa shablonlar ham ATS’ga mosmi?',
            a: 'Barcha shablonlar standart sarlavhali haqiqiy matn eksport qiladi. Bir ustunli shablonlar (Classic, Minimal, Executive, Creative, ATS Friendly) eng xavfsizi; ikki ustunli Modern shabloni zamonaviy tizimlarning aksariyatida ishlaydi.',
          },
          {
            q: 'PDF yuborgan ma’qulmi yoki Word fayl?',
            a: 'Zamonaviy tizimlar matnli PDF bilan yaxshi ishlaydi. Vakansiyada boshqa format aniq so‘ralgan bo‘lsa, shu ko‘rsatmaga amal qiling.',
          },
          {
            q: 'Rezyumem uchun ATS balini ko‘rsa bo‘ladimi?',
            a: 'ResumeFlow bal ko‘rsatmaydi, chunki har bir ish beruvchining tizimi va qidiruv mezonlari turlicha. ATS qo‘llanmamiz haqiqatan muhim omillarni tushuntiradi.',
          },
        ],
        ctaTitle: 'ATS’ga mos rezyumeingizni yarating',
        ctaText: 'ATS Friendly shabloni bilan bepul boshlang.',
      },
    },
  },
};
