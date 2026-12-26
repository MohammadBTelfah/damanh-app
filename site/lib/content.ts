export const LANGS = ["ar", "en"] as const;
export type Lang = (typeof LANGS)[number];
export const isLang = (v: string): v is Lang => (LANGS as readonly string[]).includes(v);

// Every figure below comes from the app's own quantity engine (server/utils/boq.js)
// for the demo house drawn on the page: 20 x 12 m, two floors, 240 m² each.
export const ESTIMATE = 70567;
export const OFFERS = [67700, 72000, 76900] as const;

const ar = {
  dir: "rtl",
  path: "/",
  meta: {
    title: "ضمانة | اعرف كلفة بيتك من مخططه",
    description: "ارفع صورة مخطط بيتك، واحصل على كميات المواد وكلفتها، ثم قارن عروض مقاولين موثّقين وتابع الدفعات مرحلة مرحلة.",
    ogAlt: "مخطط بيت بخطوط بيضاء على خلفية داكنة مع عبارة: اعرف كلفة بيتك قبل أول حجر",
  },
  brand: "ضمانة",
  skip: "انتقل إلى المحتوى",
  other: { label: "English", lang: "en", href: "/en" },
  download: "حمّل التطبيق",
  downloadNote: "ملف APK لأجهزة أندرويد",
  soon: "نسخة أندرويد قيد التجهيز.",
  github: "الكود على GitHub",
  hero: {
    title: ["اعرف كلفة بيتك", "قبل أول حجر"],
    text: "ارفع صورة المخطط، واحصل على الكميات والكلفة، ثم اختر مقاولًا موثّقًا.",
    more: "كيف يعمل",
  },
  problem: {
    title: "المخطط لا يخبرك بالسعر",
    text: "تعرف منه مساحة الغرف وأماكن الأبواب، ولا تعرف كم طن حديد يحتاج البيت. فيصلك سعر من كل مقاول، وليس معك رقم تقارنه به.",
  },
  how: {
    title: "ارفع المخطط، وضمانة تحسب",
    text: "يقرأ التطبيق الصورة ويستخرج الأطوال والغرف. تراجعها أنت، ثم تختار المواد.",
    steps: [
      { scene: "concrete", value: "254", unit: "م³ باطون", text: "للقواعد والأعمدة والعقدات والأدراج." },
      { scene: "steel", value: "17.8", unit: "طن حديد", text: "محسوب من باطون كل عنصر على حدة." },
      { scene: "blocks", value: "8,244", unit: "طوبة", text: "للجدران، بعد خصم الأبواب والشبابيك." },
      { scene: "stone", value: "492", unit: "م² حجر", text: "محيط البيت في ارتفاع الواجهة." },
    ],
    total: { value: "70,567", unit: "دينار", text: "مواد وأجور لبيت تجريبي من طابقين، كل طابق 240 م². وتحت كل بند طريقة حسابه." },
    note: "التقدير مبدئي، ولا يغني عن المخططات الإنشائية.",
    shot: "شاشة التقدير في التطبيق: الكلفة 70,567 دينارًا، وتحتها كمية كل مادة وسعرها",
  },
  offers: {
    title: "عروض المقاولين مقابل تقديرك",
    text: "انشر المشروع لكل المقاولين، أو أرسله إلى واحد تختاره. يصلك السعر والمدة، ويحسب التطبيق فرق كل عرض عن تقديرك.",
    verified: "كل مقاول راجع فريق ضمانة وثائقه قبل أن يقدّم عرضًا.",
    names: ["سامر خوري", "ليث حداد", "نور عبيدات"],
    months: ["14 شهرًا", "11 شهرًا", "9 أشهر"],
    estimate: "تقديرك",
    shot: "شاشة العروض في التطبيق: ثلاثة عروض، ومع كل عرض مدته وفرقه عن التقدير",
  },
  build: {
    title: "ادفع على قدر ما بُني",
    text: "العقد مقسوم إلى أربع مراحل. يرفع المقاول صور المرحلة، فتوافق عليها أو تطلب تعديلًا، ثم تسجّل الدفعة.",
    stages: [
      { percent: "20%", name: "الأساسات" },
      { percent: "35%", name: "العظم" },
      { percent: "20%", name: "القصارة والتمديدات" },
      { percent: "25%", name: "التشطيب والتسليم" },
    ],
    note: "ضمانة تسجّل الدفعات، ولا تحوّل المال.",
    shot: "شاشة الإنجاز في التطبيق: دُفعت مرحلة الأساسات، ومرحلة العظم بانتظار الموافقة",
  },
  also: {
    title: "وفي التطبيق أيضًا",
    items: [
      ["مواد أخرى", "بدّل نوع الحجر أو البلاط وشاهد السعر الجديد قبل أن تحفظ."],
      ["ملف Excel", "نزّل جدول الكميات كاملًا مع المعادلات."],
      ["محادثة", "راسل المقاول من داخل المشروع."],
      ["نزاع", "إذا اختلفتما، يراجع فريق ضمانة المشكلة ويكتب القرار."],
    ],
  },
  end: { title: "مخططك جاهز؟ سعّره", text: "صورة واضحة للمخطط تكفي للبدء." },
  demo: "الأسماء والأرقام في الصور لبيت تجريبي.",
  footer: "ضمانة، مشروع تخرّج",
  plan: {
    label: "مخطط بيت 20 في 12 مترًا، فيه صالة ومطبخ وثلاث غرف نوم",
    house: "البيت نفسه مكتملًا بطابقين وواجهة حجر",
    rooms: ["صالة", "مطبخ", "غرفة نوم", "غرفة نوم", "حمّام", "غرفة رئيسية"],
  },
};

const en: typeof ar = {
  dir: "ltr",
  path: "/en",
  meta: {
    title: "Damanah | Price your house from its floor plan",
    description: "Upload a photo of your floor plan, get material quantities and costs, then compare offers from verified contractors and pay stage by stage.",
    ogAlt: "A house floor plan in white lines on a dark background with the words: Know what your house costs before the first stone",
  },
  brand: "Damanah",
  skip: "Skip to content",
  other: { label: "العربية", lang: "ar", href: "/" },
  download: "Download the app",
  downloadNote: "APK file for Android",
  soon: "The Android version is being prepared.",
  github: "Code on GitHub",
  hero: {
    title: ["Know what your house costs", "before the first stone"],
    text: "Upload a photo of the plan, get quantities and costs, then choose a verified contractor.",
    more: "How it works",
  },
  problem: {
    title: "A floor plan doesn't tell you the price",
    text: "It shows room sizes and where the doors go, not how many tons of steel the house needs. So every contractor sends a price, and you have no number to hold it against.",
  },
  how: {
    title: "Upload the plan and Damanah does the sums",
    text: "The app reads the photo and picks out lengths and rooms. You check them, then choose the materials.",
    steps: [
      { scene: "concrete", value: "254", unit: "m³ of concrete", text: "For footings, columns, slabs and stairs." },
      { scene: "steel", value: "17.8", unit: "tons of steel", text: "Worked out from the concrete in each element." },
      { scene: "blocks", value: "8,244", unit: "blocks", text: "For the walls, with doors and windows taken out." },
      { scene: "stone", value: "492", unit: "m² of stone", text: "The perimeter times the height of the facade." },
    ],
    total: { value: "70,567", unit: "JOD", text: "Materials and labour for a demo house with two floors of 240 m². Every line shows how it was calculated." },
    note: "This is an early estimate. It doesn't replace structural drawings.",
    shot: "The estimate screen in the app: a cost of 70,567 JOD with the quantity and price of each material below it",
  },
  offers: {
    title: "Contractor offers against your estimate",
    text: "Publish the project to every contractor or send it to one you pick. You get a price and a duration, and the app shows how far each offer is from your estimate.",
    verified: "The Damanah team checks every contractor's documents before they can make an offer.",
    names: ["Samer Khoury", "Laith Haddad", "Nour Obeidat"],
    months: ["14 months", "11 months", "9 months"],
    estimate: "Your estimate",
    shot: "The offers screen in the app: three offers, each with its duration and difference from the estimate",
  },
  build: {
    title: "Pay for what has been built",
    text: "The contract is split into four stages. The contractor uploads photos of a stage, you approve it or ask for changes, then you record the payment.",
    stages: [
      { percent: "20%", name: "Foundations" },
      { percent: "35%", name: "Structure" },
      { percent: "20%", name: "Plaster and services" },
      { percent: "25%", name: "Finishing and handover" },
    ],
    note: "Damanah records payments. It doesn't move money.",
    shot: "The progress screen in the app: foundations are paid and the structure stage is waiting for approval",
  },
  also: {
    title: "Also in the app",
    items: [
      ["Other materials", "Switch the stone or tiles and see the new price before you save."],
      ["Excel file", "Download the full quantity table with its formulas."],
      ["Chat", "Message the contractor from inside the project."],
      ["Disputes", "If you disagree, the Damanah team reviews the problem and writes a decision."],
    ],
  },
  end: { title: "Got a plan? Price it", text: "A clear photo of the plan is enough to start." },
  demo: "Names and figures in the screens belong to a demo house.",
  footer: "Damanah, a graduation project",
  plan: {
    label: "Floor plan of a 20 by 12 metre house with a living room, kitchen and three bedrooms",
    house: "The same house finished, with two floors and a stone facade",
    rooms: ["Living", "Kitchen", "Bedroom", "Bedroom", "Bath", "Main bedroom"],
  },
};

export type Content = typeof ar;
export const content: Record<Lang, Content> = { ar, en };
