import { Skill, Experience, ValuePillar, Project, ContactInfo } from '../types';

// Importing generated assets
import profilePic from '../assets/images/muzaffar_boss_photo_1786361892445.jpg';
import iotLabPic from '../assets/images/ai_iot_lab_1786360694138.jpg';

export const PERSONAL_INFO = {
  name: 'Muzaffar Boydadayev',
  title: 'AI Engineer · IT Mentor · IoT Specialist',
  bio: "Software va fiziki apparatlar (hardware) o'rtasidagi intellektual ko'prik. 2 yildan ortiq Najot Ta'lim va Robbit kabi yetakchi akademiyalarda mentor sifatida 200+ dan ortiq o'quvchilarni noldan amaliy dasturchi, AI agent va robototexnika darajasiga olib chiqqanman.",
  location: 'Ochiq hamkorlik (Global Remote & Onsite)',
  education: "Farg'ona Politexnika Instituti",
  experienceYears: '2+ yil',
  studentsTaught: '200+',
  profileImage: profilePic,
  bannerImage: iotLabPic,
  languages: [
    { name: "O'zbek tili", level: 'Mukammal (Ona tili)' },
    { name: 'Rus tili', level: 'B2 (Erkin muloqot)' },
    { name: 'Ingliz tili', level: 'A2+ (Jarayonda)' }
  ],
  vibeCodingStack: [
    { name: 'Claude 3.7 / 3.5 Sonnet', desc: 'Shtormli prompt injiniring va murakkab backend/AI mantig\'ini arxitektura qilish' },
    { name: 'Cursor IDE', desc: 'AI-assisted tezkor kodlash va loyihalarni refaktoring qilish' },
    { name: 'Copilot & Codex', desc: 'Avto-to\'ldirting va avtomatik test ssenariylarini yaratish' }
  ]
};

export const CONTACT_DATA: ContactInfo = {
  phone: '+998 93 372 63 26',
  email: 'muzaffarboydadayev@gmail.com',
  telegram: '@Muzaffar_program',
  linkedin: 'muzaffar-boydadayev',
  location: 'Global Remote & Onsite',
  availability: 'Xalqaro va masofaviy hamkorlikka ochiq'
};

export const SKILLS_DATA: Skill[] = [
  // AI & ML
  { name: 'AI Agentlari', category: 'ai', level: 92, iconName: 'Bot', description: 'Avtonom agentlar va kopilot tizimlarini loyihalash hamda ishga tushirish', featured: true },
  { name: 'RAG Tizimlari', category: 'ai', level: 90, iconName: 'Database', description: 'Hujjatlar va ma\'lumotlar bazasi asosida intellektual qidiruv', featured: true },
  { name: 'LLM & Prompt Engineering', category: 'ai', level: 95, iconName: 'Cpu', description: 'Prompt optimizatsiyasi, fine-tuning va model baholash', featured: true },
  { name: 'Machine Learning', category: 'ai', level: 85, iconName: 'Brain', description: 'Klassifikatsiya, regressiya va bashorat modellari', featured: false },
  { name: 'Deep Learning', category: 'ai', level: 80, iconName: 'Network', description: 'Neyron tarmoqlari va model arxitekturalari', featured: false },
  { name: 'Media Generatsiya', category: 'ai', level: 88, iconName: 'Image', description: 'Rasm, matn va multimodal media kontent generatsiyasi', featured: false },

  // Backend & Web
  { name: 'Python', category: 'backend', level: 95, iconName: 'Code2', description: 'Skriptlar, ma\'lumotlar tahlili, AI integratsiyasi va avtomatlashtirish', featured: true },
  { name: 'Django / Django REST', category: 'backend', level: 92, iconName: 'Server', description: 'Skalalanuvchi backend arxitekturalari, RESTful API va xavfsizlik', featured: true },
  { name: 'REST API', category: 'backend', level: 94, iconName: 'Webhook', description: 'Mikroservislar arxitekturasi va API interfeyslari loyihalash', featured: true },
  { name: 'Ma\'lumotlar Bazasi', category: 'backend', level: 88, iconName: 'HardDrive', description: 'PostgreSQL, SQLite, Redis va SQL so\'rovlarini optimallash', featured: false },
  { name: 'Avtomatlashtirish', category: 'backend', level: 90, iconName: 'Zap', description: 'Workflow va biznes jarayonlarini avtomatlashtirish oqimlari', featured: false },

  // Hardware & Robotics / IoT
  { name: 'Arduino', category: 'hardware', level: 92, iconName: 'CircuitBoard', description: 'Mikrokontrollerlarni dasturlash, sensorlar va aktuatorlar bilan ishlash', featured: true },
  { name: 'ESP32 & IoT', category: 'hardware', level: 90, iconName: 'Wifi', description: 'Wi-Fi/Bluetooth asosidagi aqlli qurilmalar va IoT tizimlari', featured: true },
  { name: 'C++', category: 'hardware', level: 85, iconName: 'Binary', description: 'Mikrokontrollerlar uchun past darajali samarali C/C++ kodi', featured: true },
  { name: 'LEGO Spike & EV3', category: 'hardware', level: 95, iconName: 'Boxes', description: 'Ta\'limiy robototexnika, datchiklar va murakkab mexanizmlar', featured: true },
  { name: 'Wedo 2.0 & Makerzoid', category: 'hardware', level: 92, iconName: 'ToyBrick', description: 'Boshlang\'ich va o\'rta yoshdagi bolalar uchun robototexnika loyihalari', featured: false },
  { name: 'Video Kuzatuv Tizimlari', category: 'hardware', level: 85, iconName: 'Camera', description: 'IP kameralar va tarmoq uskunalarini sozlash, intellektual monitoring', featured: false },

  // Design & Prototyping
  { name: 'Figma', category: 'design', level: 88, iconName: 'Figma', description: 'UI/UX prototiplash, komponentlar va interfeys dizayni', featured: true },
  { name: 'FigJam', category: 'design', level: 90, iconName: 'Layout', description: 'Mindmap, loyiha arxitekturasi va komanda brain-storming vositasi', featured: false },
  { name: 'Canva', category: 'design', level: 92, iconName: 'Palette', description: 'Vizual taqdimotlar, o\'quv materiallari va media kontent', featured: false }
];

export const EXPERIENCE_DATA: Experience[] = [
  {
    id: 'najot-talim',
    role: 'IT Mentor & Dasturlash Bo\'yicha Ekspert',
    company: "Najot Ta'lim",
    period: '2024 — Hozirgacha (2+ yil)',
    location: 'Toshkent sh.',
    type: 'Dasturlash & AI Ta\'limi',
    description: [
      "Python, Django va AI yo'nalishlarida guruhlarga dars berish va amaliy mashg'ulotlar o'tkazish",
      "Interaktiv o'quv dasturi, amaliy topshiriqlar va real bozordagi keyslar tayyorlash",
      "O'quvchilarni bitiruv loyihalarida mentorlik qilish va portfolio yig'ishlarida to'g'ri yo'naltirish",
      "Yuzlab o'quvchilarni noldan amaliy junior/middle dasturchi darajasiga olib chiqish"
    ],
    skillsUsed: ['Python', 'Django', 'REST API', 'AI Agentlar', 'RAG', 'Mentoring'],
    highlightColor: 'from-emerald-500/20 to-teal-500/10'
  },
  {
    id: 'robbit',
    role: 'IT & Robototexnika Mentori',
    company: 'Robbit Akademiyasi',
    period: '2024 — Hozirgacha (2+ yil)',
    location: 'Toshkent sh.',
    type: 'Hardware & Robotics',
    description: [
      "Dasturlash, robototexnika va mikrokontrollerlar (Arduino, ESP32, EV3, Spike) bo'yicha amaliy mashg'ulotlar",
      "Yosh o'quvchilar va o'smirlar bilan ishlash: guruh boshqaruvi, motivatsiya va mantiqiy fikrlashni oshirish",
      "Robototexnika musobaqalari va ko'rgazmalar uchun maxsus fizik va elektron demolar yaratish"
    ],
    skillsUsed: ['Arduino', 'ESP32', 'C++', 'EV3', 'Spike', 'Wedo 2.0', 'Makerzoid'],
    highlightColor: 'from-cyan-500/20 to-blue-500/10'
  }
];

export const VALUE_PILLARS: ValuePillar[] = [
  {
    title: 'Bolalar va yoshlar bilan ishlash',
    subtitle: 'Natijador Metodika',
    description: "Ikki yirik markazda (Najot Ta'lim & Robbit) parallel mentorlik — turli yosh va turli darajadagi guruhlarni bir xil yuqori natijaga olib chiqish tajribasi.",
    icon: 'Users',
    bgGradient: 'from-emerald-500/10 via-teal-500/5 to-transparent'
  },
  {
    title: 'Amaliy AI & Real Tajriba',
    subtitle: 'Ishlaydigan Mahsulotlar',
    description: "Darsda va amaliyotda ko'rsatadigan AI Agent, RAG va avtomatlashtirish yechimlarim nazariy emas, real loyihalarda ishlaydigan amaliyotdan olinadi.",
    icon: 'Cpu',
    bgGradient: 'from-blue-500/10 via-cyan-500/5 to-transparent'
  },
  {
    title: 'Hardware + AI Sintezi',
    subtitle: 'Fizik va Raqamli Qamrov',
    description: "Mikrokontroller (ESP32, Arduino) va robototexnika bilimi orqali AI kurslariga laboratoriya va fizik simulyatsiyalar qo'shish imkonini beradi.",
    icon: 'Zap',
    bgGradient: 'from-purple-500/10 via-indigo-500/5 to-transparent'
  },
  {
    title: 'Kurs va Metodologiya Yaratish',
    subtitle: 'Nol Nuqtadan Dastur',
    description: "Nol nuqtadan mukammal o'quv dasturi, amaliy topshiriqlar, baholash tizimi va o'quvchilar uchun metodik materiallarni mustaqil ishlab chiqaman.",
    icon: 'BookOpen',
    bgGradient: 'from-amber-500/10 via-orange-500/5 to-transparent'
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 'ai-agent-rag',
    title: 'Avtonom AI Agent & RAG Bilimlar Bazasi',
    category: 'ai',
    description: 'Kompaniya hujjatlari va ma\'lumotlaridan aqlli qidiruv va savol-javob qiluvchi RAG tizimi.',
    longDescription: 'Python, LangChain, OpenAI/Gemini API va Vector DB asosida qurilgan intellektual agent. Katta hajmdagi hujjatlarni avtomatik indekslaydi va aniq, kontekstli javoblar qaytaradi.',
    tags: ['Python', 'AI Agents', 'RAG', 'LLM', 'Vector DB', 'Prompt Engineering'],
    featured: true,
    metrics: '99% aniqlikda javob berish'
  },
  {
    id: 'django-rest-backend',
    title: 'Skalalanuvchi Ta\'lim Plafformasi REST API',
    category: 'backend',
    description: 'O\'quv markazlar uchun topshiriqlarni baholash, studentlar darajasi va guruh boshqaruvi backend backend xizmati.',
    longDescription: 'Django REST Framework, PostgreSQL va Redis kesh tizimi yordamida ishlab chiqilgan backend REST API. JWT autentifikatsiya, tezkor so\'rovlar va avtomatik test baholash modullariga ega.',
    tags: ['Python', 'Django REST', 'PostgreSQL', 'JWT', 'REST API'],
    featured: true,
    metrics: '10,000+ so\'rov/daqiqasiga'
  },
  {
    id: 'esp32-smart-iot',
    title: 'ESP32 & Wi-Fi Aqlli Masofaviy Laboratoriya',
    category: 'hardware',
    description: 'Sensorlar ma\'lumotlarini real vaqt rejimida yig\'uvchi va ijrochi mexanizmlarni masofadan boshqaruvchi IoT tizimi.',
    longDescription: 'ESP32 mikrokontrolleri, C++, MQTT protokoli va Web dashboard orqali ishlovchi aqlli laboratoriya. Harorat, masofa va harakat sensorlarini avtomatik monitoring qiladi.',
    tags: ['ESP32', 'Arduino', 'C++', 'IoT', 'Sensors', 'MQTT'],
    featured: true,
    metrics: 'Real-vaqt monitoringi (<50ms delay)'
  },
  {
    id: 'lego-spike-robotics',
    title: 'LEGO Spike & EV3 Avtonom Robot Kompleksi',
    category: 'hardware',
    description: 'O\'quvchilar musobaqasi uchun mo\'ljallangan to\'siqlarni aylanib o\'tuvchi va yuk saralovchi avtonom robot.',
    longDescription: 'Spike Prime va EV3 platformalarida harakat sensorlari, rang sensorlari va giroskoplar yordamida dasturlangan intellektual robot. O\'quvchilarga algoritmlar va algoritmik fikrlashni o\'rgatishda qo\'llaniladi.',
    tags: ['LEGO Spike', 'EV3', 'Robotics', 'Python/Block coding', 'Hardware'],
    featured: false,
    metrics: '3x Musobaqa g\'olibi loyihasi'
  },
  {
    id: 'figma-canva-learning-ui',
    title: 'O\'quv Platformasi UI/UX & Metodik UI Sistemasi',
    category: 'design',
    description: 'Dasturlash va AI darslari uchun Figma va Canva platformalarida yaratilgan interaktiv taqdimot va UI komponentlar.',
    longDescription: 'Figma va FigJam orqali o\'quvchilar uchun interaktiv sxemalar, arxitektura diagrammalari va zamonaviy o\'quv dashboard interfeyslari.',
    tags: ['Figma', 'FigJam', 'Canva', 'UI/UX Design', 'Design System'],
    featured: false,
    metrics: '200+ O\'quvchi foydalanadi'
  }
];
