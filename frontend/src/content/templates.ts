import type { TemplateId } from '@resumeflow/shared';
import type { Locale } from '@/i18n/config';
import type { GuideSlug } from './guides';

/**
 * SEO content for public template detail pages (/{locale}/templates/{slug}).
 * Every statement here is derived from how the template is actually rendered
 * (frontend/src/components/templates/ResumePreview.tsx + packages/shared/src/render.ts).
 */
export interface TemplatePageCopy {
  /** <title> without brand suffix. */
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  overview: string[];
  bestFor: Array<{ title: string; text: string }>;
  design: string[];
  atsTitle: string;
  ats: string;
  tips: string[];
  faqs: Array<{ q: string; a: string }>;
}

export interface TemplateSeoEntry {
  id: TemplateId;
  slug: string;
  related: TemplateId[];
  guides: GuideSlug[];
  updated: string;
  copy: Record<Locale, TemplatePageCopy>;
}

export const TEMPLATE_PAGES: TemplateSeoEntry[] = [
  {
    id: 'classic',
    slug: 'classic-cv',
    related: ['ats', 'executive', 'minimal'],
    guides: ['how-to-write-a-professional-summary', 'how-to-make-an-ats-friendly-resume'],
    updated: '2026-11-27',
    copy: {
      en: {
        metaTitle: 'Classic CV Template — Traditional & Professional',
        metaDescription:
          'A traditional single-column CV template with a centered header and clean section rules. Ideal for finance, law, academia and consulting. Edit online and download as PDF.',
        h1: 'Classic CV template',
        intro:
          'A timeless, single-column layout for applications where a conservative, well-ordered CV is the safest choice.',
        overview: [
          'The Classic template puts your name and job title in a centered header, separated from the body by a rule in your accent color. Below it, every section runs in one column from top to bottom, so a reader always knows where to look next.',
          'Skills are listed as a single line of plain text separated by dots instead of tags or bars. That keeps the page calm and makes the skills easy to copy into application forms.',
        ],
        bestFor: [
          { title: 'Finance and banking', text: 'Industries where a restrained, formal document signals reliability.' },
          { title: 'Law and public sector', text: 'Applications that are often printed and read on paper.' },
          { title: 'Academia and research', text: 'Long education and publication histories that read best in one column.' },
          { title: 'Consulting', text: 'A neutral structure that keeps attention on results rather than design.' },
        ],
        design: [
          'Centered header with name, title in your accent color and a single contact line',
          'Single-column body in the order you choose',
          'Uppercase section headings with a thin divider line',
          'Skills shown as one dot-separated line of text',
          'Optional round profile photo above the name',
        ],
        atsTitle: 'Is the Classic template ATS-friendly?',
        ats: 'Yes, structurally it is one of the safest layouts: a single reading order, standard section names and real text in the exported PDF. If you apply through a portal that is known to be strict, leave the photo out and keep section names unchanged.',
        tips: [
          'Keep the summary to three or four lines — the centered header already takes visual weight.',
          'Use a dark accent color such as Navy or Charcoal for the most formal look.',
          'Put Education before Experience only if you are a recent graduate.',
        ],
        faqs: [
          {
            q: 'Can I change the accent color of the Classic template?',
            a: 'Yes. The accent color is used for your job title and the header rule. You can pick any of the preset colors in the editor and change it at any time.',
          },
          {
            q: 'Does the Classic template work for a two-page CV?',
            a: 'Yes. The PDF export splits content across A4 pages automatically, and the single-column structure continues naturally onto the second page.',
          },
        ],
      },
      uz: {
        metaTitle: 'Classic CV shabloni — an’anaviy va professional',
        metaDescription:
          'Markaziy sarlavhali an’anaviy bir ustunli CV shabloni. Moliya, huquq, ilm-fan va konsalting uchun qulay. Onlayn tahrirlang, PDF yuklab oling.',
        h1: 'Classic CV shabloni',
        intro:
          'Konservativ va tartibli CV eng ishonchli tanlov bo‘lgan arizalar uchun vaqt sinovidan o‘tgan bir ustunli dizayn.',
        overview: [
          'Classic shablonida ism va lavozim markazdagi sarlavhada joylashadi va asosiy qismdan siz tanlagan rangdagi chiziq bilan ajratiladi. Undan keyin barcha bo‘limlar yuqoridan pastga bitta ustunda davom etadi — o‘quvchi keyingi ma’lumotni qayerdan izlashni doim biladi.',
          'Ko‘nikmalar teg yoki shkala ko‘rinishida emas, nuqta bilan ajratilgan oddiy matn qatori sifatida beriladi. Bu sahifani sokin qiladi va ko‘nikmalarni ariza shakllariga nusxalashni osonlashtiradi.',
        ],
        bestFor: [
          { title: 'Moliya va bank sohasi', text: 'Vazmin, rasmiy hujjat ishonchlilik belgisi bo‘lgan sohalar.' },
          { title: 'Huquq va davlat sektori', text: 'Ko‘pincha chop etilib, qog‘ozda o‘qiladigan arizalar.' },
          { title: 'Ilm-fan va tadqiqot', text: 'Bitta ustunda yaxshi o‘qiladigan uzun ta’lim va nashrlar ro‘yxati.' },
          { title: 'Konsalting', text: 'E’tiborni dizayn emas, natijalarga qaratadigan neytral tuzilma.' },
        ],
        design: [
          'Ism, rangli lavozim va bitta qator kontaktlardan iborat markazlashgan sarlavha',
          'Siz tanlagan tartibdagi bir ustunli asosiy qism',
          'Ingichka ajratuvchi chiziqli, katta harfli bo‘lim sarlavhalari',
          'Ko‘nikmalar nuqta bilan ajratilgan bitta matn qatorida',
          'Ism ustida ixtiyoriy dumaloq rasm',
        ],
        atsTitle: 'Classic shabloni ATS tizimlariga mosmi?',
        ats: 'Ha, tuzilishi jihatidan bu eng xavfsiz dizaynlardan biri: bitta o‘qish tartibi, standart bo‘lim nomlari va eksport qilingan PDF’da haqiqiy matn. Agar qat’iy deb tanilgan portal orqali ariza topshirsangiz, rasmni qo‘shmang va bo‘lim nomlarini o‘zgartirmang.',
        tips: [
          'Xulosani uch-to‘rt qator bilan cheklang — markazdagi sarlavha allaqachon ko‘zga tashlanadi.',
          'Eng rasmiy ko‘rinish uchun Navy yoki Charcoal kabi to‘q rangni tanlang.',
          'Ta’limni Tajribadan oldin faqat yaqinda o‘qishni bitirgan bo‘lsangiz qo‘ying.',
        ],
        faqs: [
          {
            q: 'Classic shablonining rangini o‘zgartirsa bo‘ladimi?',
            a: 'Ha. Asosiy rang lavozim nomi va sarlavha chizig‘ida ishlatiladi. Muharrirdagi tayyor ranglardan birini tanlab, istalgan vaqtda almashtirishingiz mumkin.',
          },
          {
            q: 'Classic shabloni ikki sahifali CV uchun mosmi?',
            a: 'Ha. PDF eksport mazmunni A4 sahifalarga avtomatik bo‘ladi, bir ustunli tuzilma esa ikkinchi sahifada tabiiy davom etadi.',
          },
        ],
      },
    },
  },
  {
    id: 'modern',
    slug: 'modern-cv',
    related: ['creative', 'minimal', 'classic'],
    guides: ['how-to-write-a-professional-summary', 'how-to-write-a-cv-with-no-experience'],
    updated: '2026-11-27',
    copy: {
      en: {
        metaTitle: 'Modern CV Template — Two-Column Resume with Sidebar',
        metaDescription:
          'A modern two-column CV template with a sidebar for contact details, skills and languages. Great for tech, product and marketing roles. Customize online and export to PDF.',
        h1: 'Modern CV template',
        intro:
          'A contemporary two-column resume that keeps your experience front and center and your skills one glance away.',
        overview: [
          'The Modern template splits the page into a narrow sidebar and a wide main column. The sidebar holds your name, title, contact details, skills, languages and certifications; the main column is reserved for your summary, work experience, education and projects.',
          'Because the supporting details sit on the side, the main column can focus on achievements. Skills appear as compact tags, and languages are listed with their proficiency level aligned to the right.',
        ],
        bestFor: [
          { title: 'Software engineering', text: 'Long tool and technology lists fit neatly into the sidebar.' },
          { title: 'Product and design-adjacent roles', text: 'A polished look without sacrificing readability.' },
          { title: 'Startups', text: 'Recruiters who skim quickly see experience and skills side by side.' },
          { title: 'Marketing', text: 'Plenty of room for campaigns and results in the main column.' },
        ],
        design: [
          'Two columns: about one third sidebar, two thirds main content',
          'Light grey sidebar with name, title and contact details stacked vertically',
          'Skills, languages and certifications automatically placed in the sidebar',
          'Section headings underlined in your accent color',
          'Optional round photo with an accent-colored border',
        ],
        atsTitle: 'Is the Modern template ATS-friendly?',
        ats: 'The exported PDF contains real, selectable text, and most modern applicant tracking systems read two-column layouts correctly. Some older parsers can read columns in an unexpected order, though. If you are applying through a large corporate portal, consider exporting a second version with the ATS Friendly template.',
        tips: [
          'Keep skills to the ones relevant for the job — a long sidebar pushes certifications to page two.',
          'Use short contact values (for example linkedin.com/in/name) so they do not wrap.',
          'Royal Blue and Indigo accents suit the Modern layout particularly well.',
        ],
        faqs: [
          {
            q: 'Can I move skills into the main column?',
            a: 'In the Modern template, skills, languages and certifications always sit in the sidebar — that is what defines the layout. If you prefer everything in one column, switch to Classic or Minimal; your content is kept.',
          },
          {
            q: 'Is a two-column CV a good idea?',
            a: 'For most roles, yes: it is easy to skim and looks current. For strict automated screening, a single-column CV is the safer option, which is why you can switch templates at any time.',
          },
        ],
      },
      uz: {
        metaTitle: 'Modern CV shabloni — ikki ustunli rezyume',
        metaDescription:
          'Kontaktlar, ko‘nikmalar va tillar uchun yon panelli zamonaviy ikki ustunli CV shabloni. IT, mahsulot va marketing uchun qulay. PDF yuklab oling.',
        h1: 'Modern CV shabloni',
        intro:
          'Tajribangizni markazda, ko‘nikmalaringizni esa bir qarashda ko‘rinadigan joyda saqlaydigan zamonaviy ikki ustunli rezyume.',
        overview: [
          'Modern shabloni sahifani tor yon panel va keng asosiy ustunga ajratadi. Yon panelda ism, lavozim, kontaktlar, ko‘nikmalar, tillar va sertifikatlar joylashadi; asosiy ustun esa xulosa, ish tajribasi, ta’lim va loyihalar uchun.',
          'Yordamchi ma’lumotlar chetda turgani uchun asosiy ustun yutuqlarga e’tibor qaratadi. Ko‘nikmalar ixcham teglar ko‘rinishida, tillar esa o‘ng tomonda daraja bilan ko‘rsatiladi.',
        ],
        bestFor: [
          { title: 'Dasturiy ta’minot muhandisligi', text: 'Uzun texnologiyalar ro‘yxati yon panelga chiroyli joylashadi.' },
          { title: 'Mahsulot va dizaynga yaqin lavozimlar', text: 'O‘qilishni yo‘qotmasdan zamonaviy ko‘rinish.' },
          { title: 'Startaplar', text: 'Tez ko‘zdan kechiradigan rekruterlar tajriba va ko‘nikmalarni yonma-yon ko‘radi.' },
          { title: 'Marketing', text: 'Asosiy ustunda kampaniyalar va natijalar uchun keng joy.' },
        ],
        design: [
          'Ikki ustun: taxminan uchdan bir yon panel, uchdan ikki asosiy qism',
          'Ism, lavozim va kontaktlar ketma-ket joylashgan och kulrang yon panel',
          'Ko‘nikmalar, tillar va sertifikatlar avtomatik ravishda yon panelda',
          'Asosiy rang bilan tagiga chizilgan bo‘lim sarlavhalari',
          'Rangli hoshiyali ixtiyoriy dumaloq rasm',
        ],
        atsTitle: 'Modern shabloni ATS tizimlariga mosmi?',
        ats: 'Eksport qilingan PDF belgilanadigan haqiqiy matndan iborat va zamonaviy ATS tizimlarining ko‘pchiligi ikki ustunli dizaynni to‘g‘ri o‘qiydi. Biroq ba’zi eski tizimlar ustunlarni kutilmagan tartibda o‘qishi mumkin. Yirik kompaniya portali orqali ariza topshirsangiz, ATS Friendly shablonida ikkinchi versiyani ham tayyorlab qo‘ying.',
        tips: [
          'Faqat vakansiyaga mos ko‘nikmalarni qoldiring — uzun yon panel sertifikatlarni ikkinchi sahifaga suradi.',
          'Kontaktlarni qisqa yozing (masalan, linkedin.com/in/ism), shunda ular qatordan oshmaydi.',
          'Modern dizayniga Royal Blue va Indigo ranglari ayniqsa mos keladi.',
        ],
        faqs: [
          {
            q: 'Ko‘nikmalarni asosiy ustunga o‘tkazsa bo‘ladimi?',
            a: 'Modern shablonida ko‘nikmalar, tillar va sertifikatlar doim yon panelda turadi — dizaynning mohiyati shunda. Hammasi bitta ustunda bo‘lishini istasangiz, Classic yoki Minimal’ga o‘ting, ma’lumotlaringiz saqlanib qoladi.',
          },
          {
            q: 'Ikki ustunli CV yaxshi tanlovmi?',
            a: 'Aksariyat lavozimlar uchun ha: tez o‘qiladi va zamonaviy ko‘rinadi. Qat’iy avtomatik saralash uchun esa bir ustunli CV xavfsizroq, shuning uchun shablonni istalgan vaqtda almashtirish mumkin.',
          },
        ],
      },
    },
  },
  {
    id: 'minimal',
    slug: 'minimal-resume',
    related: ['classic', 'ats', 'modern'],
    guides: ['how-to-make-an-ats-friendly-resume', 'how-to-write-a-professional-summary'],
    updated: '2026-11-27',
    copy: {
      en: {
        metaTitle: 'Minimal Resume Template — Clean, Simple & Elegant',
        metaDescription:
          'A minimalist resume template with generous white space and understated grey headings. Ideal for design, architecture and leadership roles. Free PDF.',
        h1: 'Minimal resume template',
        intro: 'A quiet, Swiss-inspired layout that lets clear writing and white space do the work.',
        overview: [
          'The Minimal template removes everything that is not content. There are no colored bars or banners: just your name, a muted job title, and sections introduced by small, widely spaced uppercase headings in grey.',
          'Wider page margins give each section room to breathe, which makes this template a good match for people whose experience speaks for itself and who want the CV to feel calm and confident.',
        ],
        bestFor: [
          { title: 'Designers and architects', text: 'A restrained page that reflects good typographic taste.' },
          { title: 'Tech leadership', text: 'Senior profiles where substance matters more than decoration.' },
          { title: 'Operations and project management', text: 'Clear, scannable structure for process-heavy roles.' },
          { title: 'Anyone with concise content', text: 'Works best when each bullet point is short and specific.' },
        ],
        design: [
          'No color blocks — the default palette is near-black and grey',
          'Small uppercase section headings with wide letter spacing',
          'Generous page margins and white space between sections',
          'Single-column reading order',
          'Optional round photo beside the name',
        ],
        atsTitle: 'Is the Minimal template ATS-friendly?',
        ats: 'Yes. It is single-column, uses standard section names and exports real text. The light grey headings are purely visual, so automated systems read them like any other heading.',
        tips: [
          'Because there is little decoration, invest in strong, specific bullet points.',
          'Keep to one page if you have under ten years of experience — white space works best when it is not crowded.',
          'Try the Georgia or Inter font for a refined feel.',
        ],
        faqs: [
          {
            q: 'Is a minimal resume too plain for creative roles?',
            a: 'Not at all — many designers prefer a minimal CV and let their portfolio show their style. Add your portfolio link in the website field so it appears in the header.',
          },
          {
            q: 'Can I add color to the Minimal template?',
            a: 'The Minimal layout is intentionally monochrome. If you want an accent color, the Classic and Creative templates use it more visibly, and you can switch without losing content.',
          },
        ],
      },
      uz: {
        metaTitle: 'Minimal rezyume shabloni — sodda va nafis',
        metaDescription:
          'Keng bo‘sh joy va vazmin kulrang sarlavhali minimalistik rezyume shabloni. Dizayn, arxitektura va rahbarlik lavozimlari uchun. Bepul PDF.',
        h1: 'Minimal rezyume shabloni',
        intro: 'Aniq yozilgan matn va bo‘sh joy o‘z ishini qiladigan sokin, Shveysariya uslubidagi dizayn.',
        overview: [
          'Minimal shabloni mazmundan boshqa hamma narsani olib tashlaydi. Rangli chiziq yoki bannerlar yo‘q: faqat ismingiz, xira lavozim nomi va kichik, keng oraliqli kulrang katta harfli sarlavhalar bilan boshlanadigan bo‘limlar.',
          'Kengroq sahifa chetlari har bir bo‘limga “nafas olish” imkonini beradi. Shuning uchun bu shablon tajribasi o‘zi gapiradigan va CV’si sokin hamda ishonchli ko‘rinishini istaydiganlar uchun mos.',
        ],
        bestFor: [
          { title: 'Dizaynerlar va arxitektorlar', text: 'Yaxshi tipografik didni aks ettiruvchi vazmin sahifa.' },
          { title: 'IT rahbarlari', text: 'Bezakdan ko‘ra mazmun muhim bo‘lgan katta tajribali profillar.' },
          { title: 'Operatsiyalar va loyiha boshqaruvi', text: 'Jarayonga boy lavozimlar uchun aniq, tez o‘qiladigan tuzilma.' },
          { title: 'Mazmuni ixcham har kim', text: 'Har bir band qisqa va aniq bo‘lsa, eng yaxshi natija beradi.' },
        ],
        design: [
          'Rangli bloklar yo‘q — standart palitra qoraga yaqin va kulrang',
          'Keng harf oraliqli kichik katta harfli bo‘lim sarlavhalari',
          'Keng sahifa chetlari va bo‘limlar orasida bo‘sh joy',
          'Bir ustunli o‘qish tartibi',
          'Ism yonida ixtiyoriy dumaloq rasm',
        ],
        atsTitle: 'Minimal shabloni ATS tizimlariga mosmi?',
        ats: 'Ha. U bir ustunli, standart bo‘lim nomlaridan foydalanadi va haqiqiy matn sifatida eksport qilinadi. Och kulrang sarlavhalar faqat vizual — avtomatik tizimlar ularni oddiy sarlavha kabi o‘qiydi.',
        tips: [
          'Bezak kam bo‘lgani uchun kuchli va aniq bandlar yozishga e’tibor bering.',
          'Tajribangiz o‘n yildan kam bo‘lsa, bir sahifada qoling — bo‘sh joy siqilmaganda yaxshi ishlaydi.',
          'Nafis ko‘rinish uchun Georgia yoki Inter shriftini sinab ko‘ring.',
        ],
        faqs: [
          {
            q: 'Ijodiy lavozimlar uchun minimal rezyume juda oddiy emasmi?',
            a: 'Umuman yo‘q — ko‘plab dizaynerlar minimal CV’ni afzal ko‘radi va o‘z uslubini portfolio orqali ko‘rsatadi. Portfolio havolasini veb-sayt maydoniga qo‘shing, u sarlavhada chiqadi.',
          },
          {
            q: 'Minimal shabloniga rang qo‘shsa bo‘ladimi?',
            a: 'Minimal dizayni ataylab bir rangli. Asosiy rang kerak bo‘lsa, Classic va Creative shablonlari uni yaqqolroq ishlatadi — ma’lumotlarni yo‘qotmasdan almashtirishingiz mumkin.',
          },
        ],
      },
    },
  },
  {
    id: 'executive',
    slug: 'executive-resume',
    related: ['classic', 'modern', 'ats'],
    guides: ['how-to-write-a-professional-summary', 'how-to-make-an-ats-friendly-resume'],
    updated: '2026-11-27',
    copy: {
      en: {
        metaTitle: 'Executive Resume Template for Senior Leaders',
        metaDescription:
          'An executive resume template with a bold full-width header banner and a structured single-column body. Designed for managers, directors and senior leaders. Free to use.',
        h1: 'Executive resume template',
        intro: 'A confident layout for senior professionals who need their name and title to make an immediate impression.',
        overview: [
          'The Executive template opens with a full-width banner in your accent color. Your name, title and contact details sit inside it in white, giving the document an authoritative first impression before the reader reaches a single bullet point.',
          'Below the banner, the content runs in a single, well-spaced column. That makes it straightforward to present a long career with several leadership roles in a logical order.',
        ],
        bestFor: [
          { title: 'Directors and VPs', text: 'A strong header that reflects seniority.' },
          { title: 'Engineering and product managers', text: 'Room to describe team size, scope and outcomes.' },
          { title: 'C-suite and board candidates', text: 'A formal presentation that still reads quickly.' },
          { title: 'Strategy and business development', text: 'Clear structure for long lists of initiatives and results.' },
        ],
        design: [
          'Full-width colored header banner with white text',
          'Contact details on one line, separated by vertical bars',
          'Single-column body with comfortable spacing',
          'Headings in your accent color with a subtle divider',
          'Optional round photo with a soft white border inside the banner',
        ],
        atsTitle: 'Is the Executive template ATS-friendly?',
        ats: 'The body is a single column with standard section names, and all text — including the white text in the banner — is exported as real, selectable text. A dark accent such as Slate or Navy also keeps the header readable when printed in black and white.',
        tips: [
          'Lead with a three-line summary describing your scope: team size, budget or markets.',
          'Focus each role on two to four outcomes rather than listing responsibilities.',
          'Keep the photo out unless it is common in your target country or industry.',
        ],
        faqs: [
          {
            q: 'How long should an executive resume be?',
            a: 'Two pages is common for senior roles. Prioritize the last 10–15 years and summarize earlier positions briefly.',
          },
          {
            q: 'Will the colored banner print well?',
            a: 'Yes. The PDF is generated with background colors enabled, so the banner prints as shown. Darker accent colors give the best contrast on office printers.',
          },
        ],
      },
      uz: {
        metaTitle: 'Executive rezyume shabloni rahbarlar uchun',
        metaDescription:
          'Rangli sarlavha banneri va tartibli bir ustunli tuzilmaga ega executive rezyume shabloni. Menejerlar, direktorlar va rahbarlar uchun. Bepul.',
        h1: 'Executive rezyume shabloni',
        intro: 'Ism va lavozimi darhol taassurot qoldirishi kerak bo‘lgan tajribali mutaxassislar uchun ishonchli dizayn.',
        overview: [
          'Executive shabloni siz tanlagan rangdagi butun kenglikdagi banner bilan boshlanadi. Ism, lavozim va kontaktlar uning ichida oq rangda joylashadi — o‘quvchi birinchi bandga yetmasdanoq hujjat salobatli ko‘rinadi.',
          'Banner ostida mazmun bitta, keng oraliqli ustunda davom etadi. Bu bir nechta rahbarlik lavozimini o‘z ichiga olgan uzun karyerani mantiqiy tartibda ko‘rsatishni osonlashtiradi.',
        ],
        bestFor: [
          { title: 'Direktorlar va vitse-prezidentlar', text: 'Lavozim darajasini aks ettiruvchi kuchli sarlavha.' },
          { title: 'Muhandislik va mahsulot menejerlari', text: 'Jamoa hajmi, mas’uliyat va natijalarni yozish uchun joy.' },
          { title: 'Top-menejment nomzodlari', text: 'Tez o‘qiladigan, ammo rasmiy taqdimot.' },
          { title: 'Strategiya va biznesni rivojlantirish', text: 'Uzun tashabbuslar va natijalar ro‘yxati uchun aniq tuzilma.' },
        ],
        design: [
          'Oq matnli, butun kenglikdagi rangli sarlavha banneri',
          'Vertikal chiziq bilan ajratilgan bir qatorli kontaktlar',
          'Qulay oraliqli bir ustunli asosiy qism',
          'Ingichka ajratgichli, asosiy rangdagi sarlavhalar',
          'Banner ichida yumshoq oq hoshiyali ixtiyoriy dumaloq rasm',
        ],
        atsTitle: 'Executive shabloni ATS tizimlariga mosmi?',
        ats: 'Asosiy qism standart bo‘lim nomlariga ega bir ustunli tuzilma, barcha matn — jumladan bannerdagi oq matn ham — belgilanadigan haqiqiy matn sifatida eksport qilinadi. Slate yoki Navy kabi to‘q rang sarlavhani oq-qora chop etishda ham o‘qiladigan qiladi.',
        tips: [
          'Mas’uliyat ko‘lamini (jamoa hajmi, byudjet yoki bozorlar) tasvirlovchi uch qatorli xulosa bilan boshlang.',
          'Har bir lavozimda vazifalar ro‘yxati emas, ikki-to‘rtta natijaga e’tibor qarating.',
          'Maqsadli mamlakat yoki sohada odat bo‘lmasa, rasm qo‘shmang.',
        ],
        faqs: [
          {
            q: 'Executive rezyume qancha uzunlikda bo‘lishi kerak?',
            a: 'Yuqori lavozimlar uchun ikki sahifa odatiy. So‘nggi 10–15 yilga ustuvorlik bering, oldingi lavozimlarni qisqacha yozing.',
          },
          {
            q: 'Rangli banner chop etilganda yaxshi chiqadimi?',
            a: 'Ha. PDF fon ranglari yoqilgan holda yaratiladi, shuning uchun banner ekrandagidek chop etiladi. To‘qroq ranglar ofis printerlarida eng yaxshi kontrast beradi.',
          },
        ],
      },
    },
  },
  {
    id: 'creative',
    slug: 'creative-cv',
    related: ['modern', 'minimal', 'executive'],
    guides: ['how-to-write-a-cv-with-no-experience', 'how-to-write-a-professional-summary'],
    updated: '2026-11-27',
    copy: {
      en: {
        metaTitle: 'Creative CV Template — Modern & Readable',
        metaDescription:
          'A creative CV template with a bold accent stripe and colored skill tags on a readable single-column layout. Ideal for UX/UI, brand and frontend roles.',
        h1: 'Creative CV template',
        intro: 'Distinctive enough to be remembered, structured enough to be read in thirty seconds.',
        overview: [
          'The Creative template adds a vertical accent stripe along the left edge of the page and sets your name in extra-bold type with your title in the accent color. It is noticeable without the clutter of icons, charts or graphics.',
          'Skills appear as rounded tags tinted with your accent color, which makes a skills section easy to scan. Everything else follows a clean single-column structure.',
        ],
        bestFor: [
          { title: 'UX/UI and product designers', text: 'Shows visual sensibility while staying professional.' },
          { title: 'Brand and content strategists', text: 'A memorable look for roles judged on communication.' },
          { title: 'Frontend developers', text: 'Tag-style skills suit long lists of frameworks and tools.' },
          { title: 'Creative direction', text: 'A confident page that pairs well with a portfolio link.' },
        ],
        design: [
          'Full-height accent stripe on the left edge',
          'Extra-bold name with the job title in your accent color',
          'Skills displayed as rounded, color-tinted tags',
          'Single-column content area',
          'Optional round photo aligned to the right of the header',
        ],
        atsTitle: 'Is the Creative template ATS-friendly?',
        ats: 'Yes for most systems. The stripe is a purely decorative element with no text, the content is in one column and all text is selectable. If you know an employer uses a very strict parser, the ATS Friendly template is the conservative alternative.',
        tips: [
          'Choose one accent color and let it carry the design — Indigo, Teal and Burgundy work well.',
          'Add your portfolio or GitHub link so your work is one click away.',
          'Keep skill tags short (one to three words) so they line up neatly.',
        ],
        faqs: [
          {
            q: 'Is a creative CV appropriate for corporate jobs?',
            a: 'It can be, especially in marketing, design or product teams. For traditional industries such as banking or law, the Classic template is usually the better fit.',
          },
          {
            q: 'Does the Creative template use graphics or icons?',
            a: 'No. Its look comes from typography, a color stripe and tinted skill tags — not images — so the file stays light and the text stays readable.',
          },
        ],
      },
      uz: {
        metaTitle: 'Creative CV shabloni — zamonaviy va o‘qishli',
        metaDescription:
          'Rangli vertikal chiziq va rangli ko‘nikma teglariga ega, o‘qilishi oson bir ustunli CV shabloni. UX/UI, brend va frontend lavozimlari uchun.',
        h1: 'Creative CV shabloni',
        intro: 'Esda qoladigan darajada o‘ziga xos, o‘ttiz soniyada o‘qiladigan darajada tartibli.',
        overview: [
          'Creative shabloni sahifaning chap chetiga vertikal rangli chiziq qo‘shadi, ismingizni juda qalin shriftda, lavozimni esa asosiy rangda yozadi. U belgilar, diagramma yoki grafikalarsiz ham ko‘zga tashlanadi.',
          'Ko‘nikmalar asosiy rangga bo‘yalgan dumaloq teglar ko‘rinishida chiqadi, bu bo‘limni tez ko‘zdan kechirishni osonlashtiradi. Qolgan hamma narsa toza bir ustunli tuzilmada.',
        ],
        bestFor: [
          { title: 'UX/UI va mahsulot dizaynerlari', text: 'Professional qolgan holda vizual didni ko‘rsatadi.' },
          { title: 'Brend va kontent strateglari', text: 'Muloqot qobiliyati baholanadigan lavozimlar uchun esda qolarli ko‘rinish.' },
          { title: 'Frontend dasturchilar', text: 'Teg ko‘rinishidagi ko‘nikmalar uzun freymvork va vositalar ro‘yxatiga mos.' },
          { title: 'Kreativ direktorlar', text: 'Portfolio havolasi bilan yaxshi uyg‘unlashadigan ishonchli sahifa.' },
        ],
        design: [
          'Chap chetda butun balandlikdagi rangli chiziq',
          'Juda qalin ism va asosiy rangdagi lavozim',
          'Dumaloq, rangli teglar ko‘rinishidagi ko‘nikmalar',
          'Bir ustunli mazmun qismi',
          'Sarlavhaning o‘ng tomonida ixtiyoriy dumaloq rasm',
        ],
        atsTitle: 'Creative shabloni ATS tizimlariga mosmi?',
        ats: 'Aksariyat tizimlar uchun ha. Rangli chiziq matnsiz, sof bezak elementi; mazmun bitta ustunda va barcha matn belgilanadi. Ish beruvchi juda qat’iy tizimdan foydalanishini bilsangiz, ATS Friendly shabloni ehtiyotkor muqobil.',
        tips: [
          'Bitta asosiy rang tanlang va dizaynni unga topshiring — Indigo, Teal va Burgundy yaxshi ishlaydi.',
          'Portfolio yoki GitHub havolasini qo‘shing, ishingiz bir bosishda ko‘rinsin.',
          'Ko‘nikma teglarini qisqa yozing (bir-uch so‘z), shunda ular tekis joylashadi.',
        ],
        faqs: [
          {
            q: 'Creative CV korporativ ishlar uchun mosmi?',
            a: 'Bo‘lishi mumkin, ayniqsa marketing, dizayn yoki mahsulot jamoalarida. Bank yoki huquq kabi an’anaviy sohalar uchun odatda Classic shabloni yaxshiroq.',
          },
          {
            q: 'Creative shablonida grafika yoki belgilar bormi?',
            a: 'Yo‘q. Uning ko‘rinishi rasmlardan emas, tipografiya, rangli chiziq va rangli teglardan iborat — fayl yengil, matn esa o‘qiladigan bo‘lib qoladi.',
          },
        ],
      },
    },
  },
  {
    id: 'ats',
    slug: 'ats-friendly-resume',
    related: ['classic', 'minimal', 'executive'],
    guides: ['how-to-make-an-ats-friendly-resume', 'how-to-write-a-cv-with-no-experience'],
    updated: '2026-11-27',
    copy: {
      en: {
        metaTitle: 'ATS-Friendly Resume Template — Simple & Free',
        metaDescription:
          'A strict single-column ATS-friendly resume template with standard headings, no graphics and real text in the PDF. Built for online job portals and large employers.',
        h1: 'ATS-friendly resume template',
        intro:
          'The most conservative layout in ResumeFlow — designed so applicant tracking systems and recruiters read it the same way.',
        overview: [
          'The ATS Friendly template is deliberately plain. It uses a single column, black and grey text only, standard section names such as “Work Experience” and “Education”, and simple divider lines. There are no columns, tags, icons or color blocks that a parser could misread.',
          'Skills are written as a single dot-separated line of text, and contact details sit on one line under your name. The result is a resume that imports cleanly into application systems and still looks tidy to a human reviewer.',
        ],
        bestFor: [
          { title: 'Large companies and big tech', text: 'Applications that pass through an applicant tracking system first.' },
          { title: 'Healthcare and public institutions', text: 'Portals that extract your data into standard forms.' },
          { title: 'High-volume applications', text: 'One reliable version you can send everywhere.' },
          { title: 'Career changers and graduates', text: 'A clean base you can tailor quickly for each vacancy.' },
        ],
        design: [
          'Strict single column, top to bottom',
          'Black and grey text only — the accent color is not used',
          'Standard, unchanged section headings with thin divider lines',
          'Skills written as one plain-text line',
          'No icons, graphics, tables or text boxes',
        ],
        atsTitle: 'What makes this template ATS-friendly?',
        ats: 'Applicant tracking systems extract text from your file and map it to fields like job title, employer and dates. They work most reliably with a single reading order, common headings and real text — exactly what this template produces. No template can guarantee how every system scores you, so the content still matters most: use the job’s own keywords where they truthfully describe your experience.',
        tips: [
          'Do not add a photo: some systems and many countries discourage it.',
          'Keep dates in a consistent format, for example “Jan 2023 – Present”.',
          'Mirror the exact wording of key skills from the job description when it is accurate.',
        ],
        faqs: [
          {
            q: 'Does the ATS template guarantee my resume will pass screening?',
            a: 'No template can guarantee that. It removes common formatting problems so the system can read your CV correctly; whether you are shortlisted depends on how well your experience matches the role.',
          },
          {
            q: 'Can I use the ATS-friendly template in Uzbek?',
            a: 'Yes. Set the CV language to Uzbek and section headings appear in Uzbek. For international employers, consider keeping an English version as well.',
          },
        ],
      },
      uz: {
        metaTitle: 'ATS’ga mos rezyume shabloni — sodda va bepul',
        metaDescription:
          'Standart sarlavhalar, grafikasiz dizayn va PDF’da haqiqiy matnga ega qat’iy bir ustunli ATS’ga mos rezyume shabloni. Onlayn ish portallari va yirik kompaniyalar uchun.',
        h1: 'ATS’ga mos rezyume shabloni',
        intro:
          'ResumeFlow’dagi eng ehtiyotkor dizayn — ATS tizimlari va rekruterlar uni bir xil o‘qishi uchun yaratilgan.',
        overview: [
          'ATS Friendly shabloni ataylab sodda. U bitta ustun, faqat qora va kulrang matn, “Ish tajribasi” va “Ta’lim” kabi standart bo‘lim nomlari hamda oddiy ajratuvchi chiziqlardan foydalanadi. Tizim noto‘g‘ri o‘qishi mumkin bo‘lgan ustunlar, teglar, belgilar yoki rangli bloklar yo‘q.',
          'Ko‘nikmalar nuqta bilan ajratilgan bitta matn qatori sifatida yoziladi, kontaktlar esa ism ostida bitta qatorda turadi. Natijada rezyume ariza tizimlariga toza import qilinadi va inson uchun ham tartibli ko‘rinadi.',
        ],
        bestFor: [
          { title: 'Yirik kompaniyalar va xalqaro IT', text: 'Avval ATS tizimidan o‘tadigan arizalar.' },
          { title: 'Sog‘liqni saqlash va davlat muassasalari', text: 'Ma’lumotlaringizni standart shakllarga ko‘chiradigan portallar.' },
          { title: 'Ko‘p arizalar topshirish', text: 'Hamma joyga yuborish mumkin bo‘lgan bitta ishonchli versiya.' },
          { title: 'Soha almashtiruvchilar va bitiruvchilar', text: 'Har bir vakansiyaga tez moslash mumkin bo‘lgan toza asos.' },
        ],
        design: [
          'Yuqoridan pastga qat’iy bitta ustun',
          'Faqat qora va kulrang matn — asosiy rang ishlatilmaydi',
          'Ingichka chiziqli, o‘zgartirilmagan standart bo‘lim sarlavhalari',
          'Ko‘nikmalar bitta oddiy matn qatorida',
          'Belgilar, grafika, jadval yoki matn qutilari yo‘q',
        ],
        atsTitle: 'Bu shablonni ATS’ga mos qiladigan nima?',
        ats: 'ATS (Applicant Tracking System) faylingizdan matnni ajratib olib, uni lavozim, ish beruvchi va sanalar kabi maydonlarga joylaydi. U bitta o‘qish tartibi, keng tarqalgan sarlavhalar va haqiqiy matn bilan eng ishonchli ishlaydi — bu shablon aynan shuni beradi. Hech bir shablon har bir tizim sizni qanday baholashini kafolatlay olmaydi, shuning uchun mazmun baribir eng muhimi: vakansiyadagi kalit so‘zlarni tajribangizni to‘g‘ri tasvirlagan joylarda ishlating.',
        tips: [
          'Rasm qo‘shmang: ba’zi tizimlar va ko‘plab mamlakatlarda bu tavsiya etilmaydi.',
          'Sanalarni bir xil formatda yozing, masalan “Yan 2023 – Hozirgacha”.',
          'Asosiy ko‘nikmalarni, agar to‘g‘ri bo‘lsa, vakansiyadagi so‘zlar bilan aynan yozing.',
        ],
        faqs: [
          {
            q: 'ATS shabloni rezyumem saralashdan o‘tishini kafolatlaydimi?',
            a: 'Hech bir shablon buni kafolatlay olmaydi. U tizim CV’ingizni to‘g‘ri o‘qishi uchun keng tarqalgan formatlash muammolarini bartaraf etadi; tanlov esa tajribangiz lavozimga qanchalik mos kelishiga bog‘liq.',
          },
          {
            q: 'ATS’ga mos shablonni o‘zbek tilida ishlatsa bo‘ladimi?',
            a: 'Ha. CV tilini o‘zbekchaga o‘rnating, bo‘lim sarlavhalari o‘zbek tilida chiqadi. Xalqaro ish beruvchilar uchun inglizcha versiyani ham saqlab qo‘yish tavsiya etiladi.',
          },
        ],
      },
    },
  },
];

export function getTemplatePage(slug: string): TemplateSeoEntry | undefined {
  return TEMPLATE_PAGES.find((t) => t.slug === slug);
}

export function getTemplatePageById(id: TemplateId): TemplateSeoEntry {
  const entry = TEMPLATE_PAGES.find((t) => t.id === id);
  if (!entry) throw new Error(`Missing SEO content for template "${id}"`);
  return entry;
}

/** Shared "how to use" steps, parameterized with the template name. */
export const TEMPLATE_HOW_TO: Record<Locale, { title: string; steps: (name: string) => string[] }> = {
  en: {
    title: 'How to create your CV with this template',
    steps: (name) => [
      `Click “Use this template” — your new CV opens with the ${name} layout already selected.`,
      'Fill in your personal details, experience, education and skills. The preview updates as you type and every change is saved automatically.',
      'Optionally use the AI assistant to tighten your summary or turn notes into achievement-focused bullet points.',
      'Adjust the accent color, font and section order in Design & Layout.',
      'Download your CV as an A4 PDF and send it with your application.',
    ],
  },
  uz: {
    title: 'Ushbu shablon bilan CV qanday yaratiladi',
    steps: (name) => [
      `“Shu shablondan foydalanish” tugmasini bosing — yangi CV’ingiz ${name} dizayni tanlangan holda ochiladi.`,
      'Shaxsiy ma’lumotlar, tajriba, ta’lim va ko‘nikmalarni kiriting. Ko‘rinish yozayotganingizda yangilanadi, har bir o‘zgarish avtomatik saqlanadi.',
      'Xohlasangiz, xulosani aniqlashtirish yoki qoralamani natijaga yo‘naltirilgan bandlarga aylantirish uchun AI yordamchidan foydalaning.',
      '“Dizayn va tartib” bo‘limida rang, shrift va bo‘limlar tartibini sozlang.',
      'CV’ni A4 PDF formatda yuklab oling va arizangizga ilova qiling.',
    ],
  },
};

/** Gallery page (/{locale}/templates) copy. */
export const TEMPLATES_HUB: Record<Locale, { metaTitle: string; metaDescription: string; h1: string; intro: string }> = {
  en: {
    metaTitle: 'Free CV Templates & Resume Templates (PDF)',
    metaDescription:
      'Browse six free, professional CV templates — Classic, Modern, Minimal, Executive, Creative and ATS-friendly. Edit online and download your resume as an A4 PDF.',
    h1: 'Free CV & resume templates',
    intro:
      'Six professional templates rendered in real A4 proportions. They all share the same CV data, so you can switch at any time without losing content.',
  },
  uz: {
    metaTitle: 'Bepul CV va rezyume shablonlari (PDF)',
    metaDescription:
      'Oltita bepul professional CV shabloni: Classic, Modern, Minimal, Executive, Creative va ATS’ga mos. Onlayn tahrirlang va A4 PDF yuklab oling.',
    h1: 'Bepul CV va rezyume shablonlari',
    intro:
      'Haqiqiy A4 o‘lchamida ko‘rsatilgan oltita professional shablon. Hammasi bir xil ma’lumotdan foydalanadi, shuning uchun istalgan vaqtda mazmunni yo‘qotmasdan almashtirishingiz mumkin.',
  },
};
