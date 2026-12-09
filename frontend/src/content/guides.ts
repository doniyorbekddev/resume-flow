import type { TemplateId } from '@resumeflow/shared';
import type { Locale } from '@/i18n/config';

/**
 * Editorial guides (/{locale}/guides/{slug}).
 *
 * Paragraph and list text supports inline links written as [text](/path) — the path is
 * locale-relative ("/templates/ats-friendly-resume") and is prefixed with the page locale on render.
 *
 * To add an article: append an entry to GUIDES with a unique slug, real publish/update dates
 * and at least one locale in `copy`. Routes, sitemap, hreflang and JSON-LD are generated from it.
 */

export type GuideBlock =
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'example'; label: string; text: string };

export interface GuideSection {
  id: string;
  heading: string;
  blocks: GuideBlock[];
}

export interface GuideCopy {
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  sections: GuideSection[];
}

export const GUIDE_CATEGORIES = {
  'cv-writing': { en: 'CV writing guides', uz: 'CV yozish bo‘yicha qo‘llanmalar' },
  'ats-guides': { en: 'ATS resume guides', uz: 'ATS rezyume qo‘llanmalari' },
  'job-search': { en: 'Job search tips', uz: 'Ish qidirish bo‘yicha maslahatlar' },
  'resume-examples': { en: 'Resume examples', uz: 'Rezyume namunalari' },
  'interview-preparation': { en: 'Interview preparation', uz: 'Suhbatga tayyorgarlik' },
  'professional-development': { en: 'Professional development', uz: 'Kasbiy rivojlanish' },
} satisfies Record<string, Record<Locale, string>>;

export type GuideCategory = keyof typeof GUIDE_CATEGORIES;

export const GUIDE_SLUGS = [
  'how-to-make-an-ats-friendly-resume',
  'how-to-write-a-cv-with-no-experience',
  'how-to-write-a-professional-summary',
] as const;
export type GuideSlug = (typeof GUIDE_SLUGS)[number];

export interface Guide {
  slug: GuideSlug;
  category: GuideCategory;
  datePublished: string;
  dateModified: string;
  relatedTemplates: TemplateId[];
  copy: Partial<Record<Locale, GuideCopy>>;
}

export const GUIDES: Guide[] = [
  {
    slug: 'how-to-make-an-ats-friendly-resume',
    category: 'ats-guides',
    datePublished: '2026-11-27',
    dateModified: '2026-11-27',
    relatedTemplates: ['ats', 'classic', 'minimal'],
    copy: {
      en: {
        title: 'How to make an ATS-friendly resume',
        metaTitle: 'How to Make an ATS-Friendly Resume: Checklist',
        metaDescription:
          'Learn how applicant tracking systems read resumes, which formatting choices cause problems, how to use keywords honestly, and a quick test to check your own CV.',
        excerpt:
          'What applicant tracking systems really do with your CV, the formatting rules that matter, and a two-minute test you can run on any PDF.',
        sections: [
          {
            id: 'what-an-ats-does',
            heading: 'What an applicant tracking system actually does',
            blocks: [
              {
                type: 'p',
                text: 'An applicant tracking system (ATS) is the software employers use to collect and manage applications. When you upload a CV, the system extracts the text, tries to split it into fields such as name, job titles, employers, dates and skills, and stores it in a searchable database.',
              },
              {
                type: 'p',
                text: 'Recruiters then search and filter that database — for example by a skill, a job title or a location — and read the CVs that come up. That is why two things matter: the system must be able to read your CV correctly, and the words a recruiter searches for must actually appear in it.',
              },
              {
                type: 'p',
                text: 'You may have read that most resumes are “rejected by robots” before a human sees them. That claim is widely repeated but has no reliable public source. In practice, poorly parsed or keyword-poor CVs are simply harder to find, and the decision is usually still made by a person.',
              },
            ],
          },
          {
            id: 'formatting',
            heading: 'Formatting rules that help parsers read your CV',
            blocks: [
              {
                type: 'ul',
                items: [
                  'Use one clear reading order. A single-column layout is the safest; two-column layouts work in most modern systems but are occasionally read in the wrong order.',
                  'Keep standard section headings such as “Work Experience”, “Education” and “Skills”. Creative names like “My Journey” make it harder to map your content to the right fields.',
                  'Export real text. A scanned page or a CV saved as an image cannot be read reliably. If you can select and copy the text in your PDF, a parser can read it too.',
                  'Avoid putting key information in tables, text boxes, icons or images. Your phone number inside an icon is invisible to software.',
                  'Use a common, readable font and do not shrink the text below about 10 pt to fit everything on one page.',
                  'Send a PDF unless the job posting asks for another format. Modern systems handle text-based PDFs well; follow the employer’s instructions when they differ.',
                ],
              },
            ],
          },
          {
            id: 'keywords',
            heading: 'How to use keywords without keyword stuffing',
            blocks: [
              {
                type: 'p',
                text: 'Read the job description and note the skills, tools and qualifications that appear more than once or in the requirements list. Where they truthfully describe your experience, use the same wording in your CV. If the posting says “stakeholder management”, write that instead of a synonym.',
              },
              {
                type: 'ul',
                items: [
                  'Include both the abbreviation and the full term once: “Search Engine Optimization (SEO)”.',
                  'Use important skills inside your experience bullet points, not only in the skills list — it shows how you used them.',
                  'Never add skills you do not have, and never hide keywords in white text. Recruiters read the CV that comes up in their search, and both tactics are easy to spot.',
                ],
              },
            ],
          },
          {
            id: 'dates-and-titles',
            heading: 'Job titles, dates and contact details',
            blocks: [
              {
                type: 'p',
                text: 'Write job titles the way your industry commonly names them. If your internal title was unusual, you can add the common equivalent: “Customer Success Lead (Client Partner)”. Use one date format throughout, with month and year — for example “Mar 2022 – Present”.',
              },
              {
                type: 'p',
                text: 'Put your name, email, phone number and city at the top of the page as normal text. A LinkedIn or portfolio link is helpful; a full street address is rarely needed.',
              },
            ],
          },
          {
            id: 'copy-paste-test',
            heading: 'The two-minute copy-paste test',
            blocks: [
              {
                type: 'p',
                text: 'Before you apply, open your PDF, select all the text and paste it into a plain text editor. Then check:',
              },
              {
                type: 'ol',
                items: [
                  'Is every piece of information there, including your contact details?',
                  'Does the text appear in a logical order — name, summary, experience, education, skills?',
                  'Are dates still next to the right job, and are bullet points readable?',
                ],
              },
              {
                type: 'p',
                text: 'If the pasted text looks jumbled, a parser will likely struggle too. Switching to a single-column layout usually fixes it.',
              },
            ],
          },
          {
            id: 'in-resumeflow',
            heading: 'Building an ATS-friendly resume in ResumeFlow',
            blocks: [
              {
                type: 'p',
                text: 'Every ResumeFlow template exports text-based PDFs with standard section headings. For the most conservative option, start with the [ATS-friendly resume template](/templates/ats-friendly-resume): a strict single column, no graphics and no color. You can also read more about the [ATS resume builder](/ats-resume-builder) features.',
              },
              {
                type: 'p',
                text: 'Because all templates share the same content, you can keep a visually richer version for networking and switch to the ATS layout for portal applications in one click.',
              },
            ],
          },
        ],
      },
      uz: {
        title: 'ATS tizimiga mos rezyume qanday tayyorlanadi',
        metaTitle: 'ATS’ga mos rezyume qanday tayyorlanadi',
        metaDescription:
          'ATS tizimlari rezyumeni qanday o‘qishi, qaysi formatlash xatolari muammo tug‘dirishi, kalit so‘zlardan halol foydalanish va CV’ingizni tekshirishning oddiy usuli.',
        excerpt:
          'ATS tizimlari CV’ingiz bilan aslida nima qiladi, qaysi formatlash qoidalari muhim va istalgan PDF’ni ikki daqiqada qanday tekshirish mumkin.',
        sections: [
          {
            id: 'what-an-ats-does',
            heading: 'ATS tizimi aslida nima qiladi',
            blocks: [
              {
                type: 'p',
                text: 'ATS (Applicant Tracking System) — ish beruvchilar arizalarni yig‘ish va boshqarish uchun foydalanadigan dastur. CV yuklaganingizda tizim matnni ajratib oladi, uni ism, lavozimlar, ish joylari, sanalar va ko‘nikmalar kabi maydonlarga bo‘lishga harakat qiladi va qidiruv bazasiga saqlaydi.',
              },
              {
                type: 'p',
                text: 'Keyin rekruter bu bazadan ko‘nikma, lavozim yoki shahar bo‘yicha qidiradi va chiqqan CV’larni o‘qiydi. Shuning uchun ikki narsa muhim: tizim CV’ingizni to‘g‘ri o‘qiy olishi va rekruter qidiradigan so‘zlar unda haqiqatan mavjud bo‘lishi.',
              },
              {
                type: 'p',
                text: '“Rezyumelarning aksariyatini inson ko‘rmasdan robotlar rad etadi” degan gapni eshitgandirsiz. Bu fikr ko‘p takrorlanadi, ammo ishonchli manbaga ega emas. Amalda noto‘g‘ri o‘qilgan yoki kalit so‘zlari kam CV’ni topish shunchaki qiyinroq bo‘ladi, qarorni esa odatda baribir inson qabul qiladi.',
              },
            ],
          },
          {
            id: 'formatting',
            heading: 'CV’ni tizim to‘g‘ri o‘qishi uchun formatlash qoidalari',
            blocks: [
              {
                type: 'ul',
                items: [
                  'Bitta aniq o‘qish tartibidan foydalaning. Bir ustunli dizayn eng xavfsizi; ikki ustunli dizayn zamonaviy tizimlarning ko‘pchiligida ishlaydi, lekin ba’zan noto‘g‘ri tartibda o‘qiladi.',
                  '“Ish tajribasi”, “Ta’lim”, “Ko‘nikmalar” kabi standart sarlavhalarni saqlang. “Mening yo‘lim” kabi ijodiy nomlar ma’lumotni to‘g‘ri maydonga joylashni qiyinlashtiradi.',
                  'Haqiqiy matn eksport qiling. Skaner qilingan yoki rasm sifatida saqlangan CV ishonchli o‘qilmaydi. Agar PDF’dagi matnni belgilab nusxalay olsangiz, tizim ham uni o‘qiy oladi.',
                  'Muhim ma’lumotni jadval, matn qutisi, belgi yoki rasm ichiga joylamang. Belgi ichidagi telefon raqamingiz dastur uchun ko‘rinmaydi.',
                  'Oddiy, o‘qilishi oson shriftdan foydalaning va hammasini bir sahifaga sig‘dirish uchun matnni taxminan 10 pt’dan kichraytirmang.',
                  'Vakansiyada boshqa format so‘ralmagan bo‘lsa, PDF yuboring. Zamonaviy tizimlar matnli PDF bilan yaxshi ishlaydi; ish beruvchi boshqacha talab qilsa, uning ko‘rsatmasiga amal qiling.',
                ],
              },
            ],
          },
          {
            id: 'keywords',
            heading: 'Kalit so‘zlardan ortiqcha takrorlamasdan qanday foydalanish',
            blocks: [
              {
                type: 'p',
                text: 'Vakansiya matnini o‘qing va bir necha marta yoki talablar ro‘yxatida uchragan ko‘nikma, vosita va malakalarni belgilang. Ular tajribangizni to‘g‘ri tasvirlasa, CV’da aynan shu so‘zlarni ishlating. Vakansiyada “loyiha boshqaruvi” deyilgan bo‘lsa, sinonim emas, shu iborani yozing.',
              },
              {
                type: 'ul',
                items: [
                  'Qisqartma va to‘liq nomni bir marta birga yozing: “Search Engine Optimization (SEO)”.',
                  'Muhim ko‘nikmalarni faqat ko‘nikmalar ro‘yxatida emas, ish tajribasi bandlarida ham ishlating — ulardan qanday foydalanganingizni ko‘rsatadi.',
                  'Sizda yo‘q ko‘nikmalarni qo‘shmang va kalit so‘zlarni oq matn bilan yashirmang. Rekruter qidiruvda chiqqan CV’ni o‘qiydi, bunday usullar esa darhol ko‘zga tashlanadi.',
                ],
              },
            ],
          },
          {
            id: 'dates-and-titles',
            heading: 'Lavozim nomlari, sanalar va kontaktlar',
            blocks: [
              {
                type: 'p',
                text: 'Lavozim nomini sohangizda keng tarqalgan shaklda yozing. Kompaniyadagi nomingiz g‘ayrioddiy bo‘lsa, umumiy muqobilini qo‘shing: “Mijozlar bilan ishlash bo‘yicha yetakchi (Client Partner)”. Butun CV bo‘yicha bitta sana formatidan foydalaning — oy va yil bilan, masalan “Mar 2022 – Hozirgacha”.',
              },
              {
                type: 'p',
                text: 'Ism, email, telefon raqami va shaharni sahifa yuqorisida oddiy matn sifatida yozing. LinkedIn yoki portfolio havolasi foydali; to‘liq uy manzili deyarli hech qachon kerak emas.',
              },
            ],
          },
          {
            id: 'copy-paste-test',
            heading: 'Ikki daqiqalik “nusxalab qo‘yish” testi',
            blocks: [
              {
                type: 'p',
                text: 'Ariza topshirishdan oldin PDF’ni oching, butun matnni belgilang va oddiy matn muharririga qo‘ying. So‘ng tekshiring:',
              },
              {
                type: 'ol',
                items: [
                  'Barcha ma’lumotlar, jumladan kontaktlaringiz ham bormi?',
                  'Matn mantiqiy tartibdami — ism, xulosa, tajriba, ta’lim, ko‘nikmalar?',
                  'Sanalar to‘g‘ri ish joyi yonidami, bandlar o‘qiladimi?',
                ],
              },
              {
                type: 'p',
                text: 'Agar qo‘yilgan matn aralash-quralash ko‘rinsa, tizim ham qiynalishi ehtimoli katta. Odatda bir ustunli dizaynga o‘tish muammoni hal qiladi.',
              },
            ],
          },
          {
            id: 'in-resumeflow',
            heading: 'ResumeFlow’da ATS’ga mos rezyume yaratish',
            blocks: [
              {
                type: 'p',
                text: 'ResumeFlow’dagi har bir shablon standart sarlavhali matnli PDF eksport qiladi. Eng ehtiyotkor variant uchun [ATS’ga mos rezyume shabloni](/templates/ats-friendly-resume)dan boshlang: qat’iy bitta ustun, grafika va ranglarsiz. [ATS rezyume konstruktori](/ats-resume-builder) imkoniyatlari haqida ham o‘qishingiz mumkin.',
              },
              {
                type: 'p',
                text: 'Barcha shablonlar bir xil mazmundan foydalangani uchun tanishlar orqali yuborish uchun chiroyliroq versiyani saqlab, portal arizalari uchun bir bosishda ATS dizayniga o‘tishingiz mumkin.',
              },
            ],
          },
        ],
      },
    },
  },
  {
    slug: 'how-to-write-a-cv-with-no-experience',
    category: 'cv-writing',
    datePublished: '2026-11-27',
    dateModified: '2026-11-27',
    relatedTemplates: ['classic', 'minimal', 'ats'],
    copy: {
      en: {
        title: 'How to write a CV with no work experience',
        metaTitle: 'How to Write a CV with No Work Experience',
        metaDescription:
          'A practical guide for students and graduates: what to put on a CV with no work experience, how to order the sections, and examples of projects, volunteering and skills.',
        excerpt:
          'You have more to show than you think. How to turn studies, projects, volunteering and part-time work into a convincing first CV.',
        sections: [
          {
            id: 'mindset',
            heading: 'Start from what you can offer, not what you lack',
            blocks: [
              {
                type: 'p',
                text: 'Employers hiring for entry-level roles know you have not held a full-time job yet. What they want to see is evidence that you can learn quickly, take responsibility and finish what you start. Coursework, projects, volunteering, part-time jobs and competitions can all provide that evidence.',
              },
            ],
          },
          {
            id: 'structure',
            heading: 'The best structure for a first CV',
            blocks: [
              {
                type: 'ol',
                items: [
                  'Contact details: name, phone, email, city, and a LinkedIn or portfolio link if you have one.',
                  'A short professional summary (two or three lines) that says what you are studying or have studied and what kind of role you want.',
                  'Education — placed before experience, because it is currently your strongest section.',
                  'Projects: academic, personal or team projects that show real skills.',
                  'Experience: internships, part-time work, freelance tasks and volunteering.',
                  'Skills and languages.',
                  'Certifications and achievements, such as courses, olympiads or awards.',
                ],
              },
              { type: 'p', text: 'Keep it to one page. A focused page is far more convincing than two pages of filler.' },
            ],
          },
          {
            id: 'education',
            heading: 'Make your education section work harder',
            blocks: [
              {
                type: 'p',
                text: 'Do not stop at the university name and dates. Add the details that are relevant to the job you want:',
              },
              {
                type: 'ul',
                items: [
                  'Relevant courses (three to five, not the full list).',
                  'Your thesis or final project topic, with one line about the result.',
                  'Your grade or GPA if it is strong.',
                  'Exchange programs, scholarships or student leadership roles.',
                ],
              },
            ],
          },
          {
            id: 'projects',
            heading: 'Projects are your work experience',
            blocks: [
              {
                type: 'p',
                text: 'For each project, write one line about what it was and one or two bullet points about what you did and what came out of it. Use action verbs and concrete details.',
              },
              {
                type: 'example',
                label: 'Example',
                text: 'Student budget tracker (team of 3, course project) — Built the expense dashboard in React and connected it to a REST API; the app was presented to 40 students and used by our group for a semester.',
              },
              {
                type: 'p',
                text: 'Non-technical roles work the same way: organizing a university event, running a social media page for a club or writing a research report are all projects.',
              },
            ],
          },
          {
            id: 'experience',
            heading: 'What counts as experience',
            blocks: [
              {
                type: 'ul',
                items: [
                  'Internships, even short or unpaid ones.',
                  'Part-time and seasonal jobs — sales, tutoring, delivery or customer service all build transferable skills like communication and reliability.',
                  'Freelance or family-business work, described honestly.',
                  'Volunteering and community work.',
                ],
              },
              {
                type: 'p',
                text: 'Describe what you were responsible for and, where possible, a result: “Tutored five school students in mathematics; three improved their final grade by one level.”',
              },
            ],
          },
          {
            id: 'skills',
            heading: 'Skills and languages',
            blocks: [
              {
                type: 'p',
                text: 'List specific hard skills (software, tools, methods) rather than generic soft skills. Show soft skills through your bullet points instead. For languages, give a clear level and, if you have one, a recognized certificate such as an IELTS score or a CEFR level.',
              },
            ],
          },
          {
            id: 'summary-example',
            heading: 'An example summary for a graduate',
            blocks: [
              {
                type: 'example',
                label: 'Example',
                text: 'Economics graduate (Tashkent State University of Economics, 2026) with internship experience in financial reporting and strong Excel and Power BI skills. Looking for a junior analyst role where I can turn data into clear recommendations.',
              },
              {
                type: 'p',
                text: 'For more examples and a simple formula, read [how to write a professional summary](/guides/how-to-write-a-professional-summary).',
              },
            ],
          },
          {
            id: 'mistakes',
            heading: 'Common mistakes to avoid',
            blocks: [
              {
                type: 'ul',
                items: [
                  'Leaving out projects and volunteering because they “are not real jobs”.',
                  'Listing skills you cannot demonstrate in an interview.',
                  'Using an unprofessional email address — create a simple one with your name.',
                  'Sending the same CV to every vacancy instead of adjusting the summary and skills.',
                ],
              },
              {
                type: 'p',
                text: 'A clean, simple layout suits a first CV best. The [Classic CV template](/templates/classic-cv) and [Minimal resume template](/templates/minimal-resume) both keep the focus on content — and with [our free CV maker](/free-cv-maker) you can create and download it without paying.',
              },
            ],
          },
        ],
      },
      uz: {
        title: 'Ish tajribasiz CV qanday yoziladi',
        metaTitle: 'Ish tajribasiz CV qanday yoziladi',
        metaDescription:
          'Talaba va bitiruvchilar uchun amaliy qo‘llanma: tajribasiz CV’ga nima yozish, bo‘limlarni qanday tartiblash hamda loyihalar, ko‘ngillilik va ko‘nikmalar namunalari.',
        excerpt:
          'Ko‘rsatadigan narsangiz o‘ylaganingizdan ko‘proq. O‘qish, loyihalar, ko‘ngillilik va qisman bandlikni ishonarli birinchi CV’ga qanday aylantirish mumkin.',
        sections: [
          {
            id: 'mindset',
            heading: 'Yo‘q narsadan emas, bera oladigan narsangizdan boshlang',
            blocks: [
              {
                type: 'p',
                text: 'Boshlang‘ich lavozimga ishchi qidirayotgan ish beruvchi sizda hali to‘liq stavkadagi ish bo‘lmaganini biladi. U tez o‘rganishingiz, mas’uliyat olishingiz va boshlagan ishni oxiriga yetkazishingizga dalil ko‘rmoqchi. O‘quv ishlari, loyihalar, ko‘ngillilik, qisman bandlik va tanlovlar — bularning barchasi shunday dalil bo‘la oladi.',
              },
            ],
          },
          {
            id: 'structure',
            heading: 'Birinchi CV uchun eng yaxshi tuzilma',
            blocks: [
              {
                type: 'ol',
                items: [
                  'Kontaktlar: ism, telefon, email, shahar va bo‘lsa LinkedIn yoki portfolio havolasi.',
                  'Qisqa kasbiy xulosa (ikki-uch qator): nimani o‘qiyotganingiz yoki o‘qiganingiz va qanday lavozim istashingiz.',
                  'Ta’lim — tajribadan oldin, chunki hozircha bu eng kuchli bo‘limingiz.',
                  'Loyihalar: haqiqiy ko‘nikmalarni ko‘rsatadigan o‘quv, shaxsiy yoki jamoaviy loyihalar.',
                  'Tajriba: amaliyot, qisman bandlik, frilans topshiriqlar va ko‘ngillilik.',
                  'Ko‘nikmalar va tillar.',
                  'Sertifikatlar va yutuqlar: kurslar, olimpiadalar yoki mukofotlar.',
                ],
              },
              { type: 'p', text: 'Bir sahifada qoling. Aniq yozilgan bitta sahifa “suv”ga to‘la ikki sahifadan ancha ishonarliroq.' },
            ],
          },
          {
            id: 'education',
            heading: 'Ta’lim bo‘limidan to‘liq foydalaning',
            blocks: [
              {
                type: 'p',
                text: 'Faqat universitet nomi va yillar bilan cheklanmang. Siz istagan ishga aloqador tafsilotlarni qo‘shing:',
              },
              {
                type: 'ul',
                items: [
                  'Mavzuga oid fanlar (to‘liq ro‘yxat emas, uch-beshtasi).',
                  'Bitiruv ishi yoki yakuniy loyiha mavzusi va natijasi haqida bir qator.',
                  'Yuqori bo‘lsa, o‘rtacha ball yoki GPA.',
                  'Almashinuv dasturlari, stipendiyalar yoki talabalar tashkilotidagi yetakchilik.',
                ],
              },
            ],
          },
          {
            id: 'projects',
            heading: 'Loyihalar — sizning ish tajribangiz',
            blocks: [
              {
                type: 'p',
                text: 'Har bir loyiha uchun u nima ekanligi haqida bir qator va nima qilganingiz hamda natijasi haqida bir-ikki band yozing. Harakat fe’llari va aniq tafsilotlardan foydalaning.',
              },
              {
                type: 'example',
                label: 'Namuna',
                text: 'Talabalar byudjeti ilovasi (3 kishilik jamoa, kurs loyihasi) — React’da xarajatlar panelini yaratdim va uni REST API’ga uladim; ilova 40 nafar talabaga taqdim etildi va guruhimiz bir semestr davomida undan foydalandi.',
              },
              {
                type: 'p',
                text: 'Texnik bo‘lmagan lavozimlarda ham xuddi shunday: universitet tadbirini tashkil qilish, to‘garakning ijtimoiy tarmoq sahifasini yuritish yoki tadqiqot hisobotini yozish — bularning barchasi loyiha.',
              },
            ],
          },
          {
            id: 'experience',
            heading: 'Nimalar tajriba hisoblanadi',
            blocks: [
              {
                type: 'ul',
                items: [
                  'Amaliyot — qisqa yoki to‘lovsiz bo‘lsa ham.',
                  'Qisman va mavsumiy ishlar — savdo, repetitorlik, yetkazib berish yoki mijozlarga xizmat ko‘rsatish muloqot va mas’uliyat kabi ko‘nikmalarni rivojlantiradi.',
                  'Frilans yoki oilaviy biznesdagi ish — halol tasvirlangan holda.',
                  'Ko‘ngillilik va jamoat ishlari.',
                ],
              },
              {
                type: 'p',
                text: 'Nimaga mas’ul bo‘lganingizni va iloji bo‘lsa natijani yozing: “Besh nafar maktab o‘quvchisiga matematikadan dars berdim; ulardan uchtasining yakuniy bahosi bir pog‘ona oshdi.”',
              },
            ],
          },
          {
            id: 'skills',
            heading: 'Ko‘nikmalar va tillar',
            blocks: [
              {
                type: 'p',
                text: 'Umumiy “soft skill”lar o‘rniga aniq texnik ko‘nikmalarni (dasturlar, vositalar, usullar) yozing — muloqot yoki jamoada ishlash qobiliyatini esa tajriba bandlari orqali ko‘rsating. Tillar uchun aniq darajani va bo‘lsa, IELTS bali yoki CEFR darajasi kabi tan olingan sertifikatni ko‘rsating. Masalan: o‘zbek — ona tili, rus — erkin, ingliz — IELTS 6.5.',
              },
            ],
          },
          {
            id: 'summary-example',
            heading: 'Bitiruvchi uchun xulosa namunasi',
            blocks: [
              {
                type: 'example',
                label: 'Namuna',
                text: 'Toshkent davlat iqtisodiyot universitetining iqtisodiyot yo‘nalishi bitiruvchisi (2026), moliyaviy hisobot bo‘yicha amaliyot tajribasi va Excel hamda Power BI’ni yaxshi biladi. Ma’lumotlarni aniq tavsiyalarga aylantira oladigan kichik tahlilchi lavozimini izlamoqda.',
              },
              {
                type: 'p',
                text: 'Ko‘proq namunalar va oddiy formula uchun [kasbiy xulosa qanday yoziladi](/guides/how-to-write-a-professional-summary) qo‘llanmasini o‘qing.',
              },
            ],
          },
          {
            id: 'mistakes',
            heading: 'Qochish kerak bo‘lgan keng tarqalgan xatolar',
            blocks: [
              {
                type: 'ul',
                items: [
                  'Loyiha va ko‘ngillilikni “haqiqiy ish emas” deb tashlab ketish.',
                  'Suhbatda isbotlay olmaydigan ko‘nikmalarni yozish.',
                  'Noprofessional email manzil — ismingiz bilan oddiy manzil oching.',
                  'Har bir vakansiyaga xulosa va ko‘nikmalarni moslamasdan bir xil CV yuborish.',
                ],
              },
              {
                type: 'p',
                text: 'Birinchi CV uchun toza va sodda dizayn eng yaxshisi. [Classic CV shabloni](/templates/classic-cv) va [Minimal rezyume shabloni](/templates/minimal-resume) e’tiborni mazmunga qaratadi — [bepul CV yaratish](/free-cv-maker) xizmatimiz orqali uni to‘lovsiz tayyorlab, yuklab olishingiz mumkin.',
              },
            ],
          },
        ],
      },
    },
  },
  {
    slug: 'how-to-write-a-professional-summary',
    category: 'cv-writing',
    datePublished: '2026-11-27',
    dateModified: '2026-11-27',
    relatedTemplates: ['modern', 'executive', 'classic'],
    copy: {
      en: {
        title: 'How to write a professional summary for your CV',
        metaTitle: 'How to Write a CV Professional Summary + Examples',
        metaDescription:
          'A simple four-part formula for a CV professional summary, examples for students, mid-level and senior candidates, and the clichés recruiters skip.',
        excerpt:
          'Two to four lines at the top of your CV decide whether a recruiter keeps reading. A simple formula, real examples and phrases to avoid.',
        sections: [
          {
            id: 'what-it-is',
            heading: 'What a professional summary is for',
            blocks: [
              {
                type: 'p',
                text: 'The professional summary is the short paragraph under your name. Its job is to tell the reader, in a few seconds, who you are professionally, what you are good at and why you fit this kind of role. It is not a list of personality traits, and it is not your whole career in miniature.',
              },
            ],
          },
          {
            id: 'formula',
            heading: 'A simple four-part formula',
            blocks: [
              {
                type: 'ol',
                items: [
                  'Who you are: your current or target title and years of experience.',
                  'Your focus: the area, industry or type of work you specialize in.',
                  'Proof: one or two achievements or strengths, ideally with a concrete detail.',
                  'Direction (optional): the kind of role or challenge you are looking for.',
                ],
              },
              {
                type: 'p',
                text: 'Aim for two to four lines — roughly 40 to 70 words. Leave out “I” and write in a compact, slightly telegraphic style, which is the convention for CVs.',
              },
            ],
          },
          {
            id: 'examples',
            heading: 'Examples by career stage',
            blocks: [
              {
                type: 'example',
                label: 'Student or graduate',
                text: 'Computer science student (final year) with two internship projects in backend development using Node.js and PostgreSQL. Comfortable working in agile teams and documenting APIs. Seeking a junior developer role from summer 2026.',
              },
              {
                type: 'example',
                label: 'Mid-level',
                text: 'Digital marketing specialist with 5 years of experience in performance campaigns for e-commerce brands. Managed monthly ad budgets across Google and Meta and rebuilt reporting in Looker Studio, cutting weekly reporting time in half.',
              },
              {
                type: 'example',
                label: 'Senior / leadership',
                text: 'Engineering manager with 12 years in software delivery, the last 5 leading teams of up to 20 engineers. Introduced a release process that moved deployments from monthly to weekly. Focused on growing people and building reliable platforms.',
              },
              {
                type: 'example',
                label: 'Career change',
                text: 'Former secondary-school teacher moving into instructional design, with 7 years of experience creating lesson plans and assessments. Recently completed a certificate in e-learning development and built three interactive courses in Articulate Rise.',
              },
            ],
          },
          {
            id: 'tailoring',
            heading: 'Tailor it to each application',
            blocks: [
              {
                type: 'p',
                text: 'The summary is the easiest part of the CV to adapt. Before each application, check the job title and two or three key requirements in the posting, and make sure your summary reflects them where they are true. If the role is “Data Analyst” and you wrote “Business Intelligence Specialist”, consider using the employer’s wording.',
              },
            ],
          },
          {
            id: 'avoid',
            heading: 'Phrases recruiters skip',
            blocks: [
              {
                type: 'ul',
                items: [
                  '“Hard-working, motivated team player” — everyone writes it; show it with a result instead.',
                  '“Looking for an opportunity to grow” — focus on what you bring, not only what you want.',
                  '“Excellent communication skills” without any evidence.',
                  'A summary longer than the first job description below it.',
                ],
              },
            ],
          },
          {
            id: 'summary-vs-objective',
            heading: 'Summary or objective?',
            blocks: [
              {
                type: 'p',
                text: 'An objective states what you want; a summary states what you offer. Today most CVs use a summary. If you have little experience, you can combine the two by ending your summary with the role you are targeting — as in the graduate example above. See also [how to write a CV with no work experience](/guides/how-to-write-a-cv-with-no-experience).',
              },
            ],
          },
          {
            id: 'with-ai',
            heading: 'Using AI to draft your summary — responsibly',
            blocks: [
              {
                type: 'p',
                text: 'An AI assistant is useful for turning your notes into a tighter paragraph, but it should only work with facts you provide. In ResumeFlow, the [AI resume builder](/ai-resume-builder) generates a summary from the experience and skills already in your CV and never invents employers, dates or numbers. Always read the suggestion and edit it so it sounds like you.',
              },
            ],
          },
        ],
      },
      uz: {
        title: 'CV uchun kasbiy xulosa qanday yoziladi',
        metaTitle: 'CV uchun kasbiy xulosa qanday yoziladi',
        metaDescription:
          'CV’dagi kasbiy xulosa uchun oddiy to‘rt qismli formula, talaba, o‘rta va yuqori darajadagi nomzodlar uchun namunalar hamda rekruterlar o‘tkazib yuboradigan iboralar.',
        excerpt:
          'CV yuqorisidagi ikki-to‘rt qator rekruter o‘qishni davom ettirishini hal qiladi. Oddiy formula, real namunalar va qochish kerak bo‘lgan iboralar.',
        sections: [
          {
            id: 'what-it-is',
            heading: 'Kasbiy xulosa nima uchun kerak',
            blocks: [
              {
                type: 'p',
                text: 'Kasbiy xulosa — ismingiz ostidagi qisqa xatboshi. Uning vazifasi o‘quvchiga bir necha soniyada kasbiy jihatdan kim ekaningizni, nimada kuchli ekaningizni va nega bu turdagi lavozimga mos kelishingizni aytish. Bu xarakter xususiyatlari ro‘yxati ham, butun karyerangizning qisqacha bayoni ham emas.',
              },
            ],
          },
          {
            id: 'formula',
            heading: 'Oddiy to‘rt qismli formula',
            blocks: [
              {
                type: 'ol',
                items: [
                  'Kimsiz: hozirgi yoki maqsadli lavozimingiz va tajriba yillari.',
                  'Yo‘nalishingiz: ixtisoslashgan sohangiz, tarmog‘ingiz yoki ish turi.',
                  'Dalil: bir-ikkita yutuq yoki kuchli tomon, iloji bo‘lsa aniq tafsilot bilan.',
                  'Maqsad (ixtiyoriy): qanday lavozim yoki vazifani izlayotganingiz.',
                ],
              },
              {
                type: 'p',
                text: 'Ikki-to‘rt qatorni — taxminan 40–70 so‘zni mo‘ljal qiling. “Men” so‘zini tushirib qoldiring va ixcham uslubda yozing: CV uchun bu odatiy hol.',
              },
            ],
          },
          {
            id: 'examples',
            heading: 'Karyera bosqichlari bo‘yicha namunalar',
            blocks: [
              {
                type: 'example',
                label: 'Talaba yoki bitiruvchi',
                text: 'Kompyuter injiniringi yo‘nalishi bitiruvchi kurs talabasi, Node.js va PostgreSQL yordamida backend bo‘yicha ikkita amaliyot loyihasida qatnashgan. Agile jamoalarda ishlash va API hujjatlarini yozishga odatlangan. 2026-yil yozidan kichik dasturchi lavozimini izlamoqda.',
              },
              {
                type: 'example',
                label: 'O‘rta daraja',
                text: 'Elektron tijorat brendlari uchun samaradorlikka yo‘naltirilgan kampaniyalarda 5 yillik tajribaga ega raqamli marketing mutaxassisi. Google va Meta’dagi oylik reklama byudjetlarini boshqargan, Looker Studio’da hisobotlarni qayta qurib, haftalik hisobot vaqtini ikki baravar qisqartirgan.',
              },
              {
                type: 'example',
                label: 'Yuqori daraja / rahbar',
                text: 'Dasturiy ta’minot yetkazib berishda 12 yillik tajribaga ega muhandislik menejeri, so‘nggi 5 yilda 20 nafargacha muhandisdan iborat jamoalarni boshqargan. Relizlarni oylikdan haftalikka o‘tkazgan jarayonni joriy etgan. Odamlarni rivojlantirish va ishonchli platformalar qurishga e’tibor qaratadi.',
              },
              {
                type: 'example',
                label: 'Soha almashtirish',
                text: 'O‘quv dizayni yo‘nalishiga o‘tayotgan sobiq maktab o‘qituvchisi, dars rejalari va baholash materiallarini yaratishda 7 yillik tajribaga ega. Yaqinda e-learning bo‘yicha sertifikat dasturini tugatgan va Articulate Rise’da uchta interaktiv kurs yaratgan.',
              },
            ],
          },
          {
            id: 'tailoring',
            heading: 'Har bir arizaga moslang',
            blocks: [
              {
                type: 'p',
                text: 'Xulosa — CV’ning eng oson moslanadigan qismi. Har bir arizadan oldin vakansiyadagi lavozim nomi va ikki-uchta asosiy talabni tekshiring va ular to‘g‘ri bo‘lgan joyda xulosangizda aks etishiga ishonch hosil qiling. Lavozim “Ma’lumotlar tahlilchisi” bo‘lsa-yu, siz “BI mutaxassisi” deb yozgan bo‘lsangiz, ish beruvchining iborasidan foydalanishni o‘ylab ko‘ring.',
              },
            ],
          },
          {
            id: 'avoid',
            heading: 'Rekruterlar o‘tkazib yuboradigan iboralar',
            blocks: [
              {
                type: 'ul',
                items: [
                  '“Mehnatkash, maqsadga intiluvchan, jamoada ishlay oladigan” — buni hamma yozadi; o‘rniga natija bilan ko‘rsating.',
                  '“O‘sish imkoniyatini izlayapman” — faqat nima istashingizga emas, nima bera olishingizga e’tibor qarating.',
                  'Hech qanday dalilsiz “a’lo darajadagi muloqot ko‘nikmalari”.',
                  'Ostidagi birinchi ish tavsifidan uzunroq xulosa.',
                ],
              },
            ],
          },
          {
            id: 'summary-vs-objective',
            heading: 'Xulosa yoki maqsad?',
            blocks: [
              {
                type: 'p',
                text: 'Maqsad nima istashingizni, xulosa esa nima taklif qilishingizni bildiradi. Bugungi kunda ko‘pchilik CV’larda xulosa ishlatiladi. Tajribangiz kam bo‘lsa, xulosani maqsadli lavozim bilan yakunlab, ikkalasini birlashtirishingiz mumkin — yuqoridagi bitiruvchi namunasidagi kabi. Shuningdek, [ish tajribasiz CV qanday yoziladi](/guides/how-to-write-a-cv-with-no-experience) qo‘llanmasini ham o‘qing.',
              },
            ],
          },
          {
            id: 'with-ai',
            heading: 'Xulosani AI bilan yozish — mas’uliyat bilan',
            blocks: [
              {
                type: 'p',
                text: 'AI yordamchi qoralamangizni ixchamroq xatboshiga aylantirishda foydali, lekin u faqat siz bergan faktlar bilan ishlashi kerak. ResumeFlow’dagi [AI rezyume konstruktori](/ai-resume-builder) xulosani CV’ingizdagi mavjud tajriba va ko‘nikmalardan yaratadi va ish joyi, sana yoki raqamlarni o‘ylab topmaydi. Taklifni doim o‘qib chiqing va o‘zingizga xos qilib tahrirlang.',
              },
            ],
          },
        ],
      },
    },
  },
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

export function guidesForLocale(locale: Locale): Array<Guide & { localized: GuideCopy }> {
  return GUIDES.flatMap((g) => {
    const localized = g.copy[locale];
    return localized ? [{ ...g, localized }] : [];
  });
}

export function guideLocales(guide: Guide): Locale[] {
  return (Object.keys(guide.copy) as Locale[]).filter((l) => guide.copy[l]);
}

/** Estimated reading time in minutes (≈200 words per minute). */
export function readingMinutes(copy: GuideCopy): number {
  const text = copy.sections
    .flatMap((s) => [s.heading, ...s.blocks.flatMap((b) => ('items' in b ? b.items : [b.text]))])
    .join(' ');
  return Math.max(1, Math.round(text.split(/\s+/).length / 200));
}

/** Hub page copy. */
export const GUIDES_HUB: Record<Locale, { metaTitle: string; metaDescription: string; h1: string; intro: string }> = {
  en: {
    metaTitle: 'CV Writing Guides & Resume Tips',
    metaDescription:
      'Practical, honest guides on writing a CV: ATS-friendly formatting, professional summaries, and how to build a strong CV with no work experience.',
    h1: 'CV writing guides',
    intro:
      'Clear, practical advice for writing a CV that gets read — based on how recruiters and applicant tracking systems actually work, without myths or filler.',
  },
  uz: {
    metaTitle: 'CV yozish bo‘yicha qo‘llanmalar va maslahatlar',
    metaDescription:
      'CV yozish bo‘yicha amaliy qo‘llanmalar: ATS’ga mos formatlash, kasbiy xulosa yozish va ish tajribasiz kuchli CV tayyorlash.',
    h1: 'CV yozish bo‘yicha qo‘llanmalar',
    intro:
      'O‘qiladigan CV yozish bo‘yicha aniq va amaliy maslahatlar — afsonalar va ortiqcha gaplarsiz, rekruterlar va ATS tizimlari aslida qanday ishlashiga asoslangan.',
  },
};
