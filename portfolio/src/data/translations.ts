export type Language = 'uz' | 'ru' | 'en' | 'uz_cyrl';

export interface Translations {
  nav: {
    about: string;
    skills: string;
    projects: string;
    experience: string;
    simulators: string;
    contact: string;
    resumeBtn: string;
  };
  hero: {
    availabilityBadge: string;
    roleTag: string;
    greeting: string;
    name: string;
    title: string;
    bio: string;
    coreTechStack: string;
    viewProjects: string;
    telegramBtn: string;
    resumeBtn: string;
    activeStatus: string;
    studentsCount: string;
    experienceCount: string;
    projectsCount: string;
    photoTabProfile: string;
    photoTabLab: string;
  };
  about: {
    tag: string;
    title: string;
    subtitle: string;
    labBadge: string;
    labTitle: string;
    labDesc: string;
    studentsTaughtLabel: string;
    labLogsLabel: string;
    expandImage: string;
    methodologyTitle: string;
    methodologyDesc: string;
    eduTitle: string;
    eduSubtitle: string;
    eduDesc: string;
    langTitle: string;
    availabilityTitle: string;
    availabilityDesc: string;
  };
  skills: {
    tag: string;
    title: string;
    subtitle: string;
    allCategory: string;
    aiCategory: string;
    backendCategory: string;
    hardwareCategory: string;
    designCategory: string;
  };
  projects: {
    tag: string;
    title: string;
    subtitle: string;
    allFilter: string;
    aiFilter: string;
    backendFilter: string;
    hardwareFilter: string;
    designFilter: string;
    filterAll: string;
    filterAi: string;
    filterBackend: string;
    filterHardware: string;
    filterDesign: string;
    metricsLabel: string;
    detailsBtn: string;
    modalDescTitle: string;
    modalResultTitle: string;
    modalStackTitle: string;
    modalClose: string;
  };
  experience: {
    tag: string;
    title: string;
    subtitle: string;
    skillsHeader: string;
  };
  simulators: {
    tag: string;
    title: string;
    subtitle: string;
    aiSimTitle: string;
    aiSimDesc: string;
    esp32SimTitle: string;
    esp32SimDesc: string;
    runSimulation: string;
    simActive: string;
  };
  valueProp: {
    tag: string;
    title: string;
    subtitle: string;
  };
  valueProps: {
    tag: string;
    title: string;
    subtitle: string;
  };
  contact: {
    tag: string;
    title: string;
    subtitle: string;
    telegramLabel: string;
    telegramBtn: string;
    phoneLabel: string;
    callBtn: string;
    emailLabel: string;
    locationLabel: string;
    availabilityTitle: string;
    availabilityDesc: string;
    copy: string;
    copied: string;
    writeMsg: string;
    callMsg: string;
    formTitle: string;
    formSubtitle: string;
    nameField: string;
    nameLabel: string;
    namePlaceholder: string;
    contactField: string;
    contactLabel: string;
    contactPlaceholder: string;
    msgField: string;
    messageLabel: string;
    msgPlaceholder: string;
    messagePlaceholder: string;
    sendBtn: string;
    sentSuccess: string;
    successTitle: string;
    sentDesc: string;
    successDesc: string;
  };
  footer: {
    tagline: string;
    description: string;
    copyright: string;
    rights: string;
    backToTop: string;
    scrollTop: string;
    remoteStatus: string;
  };
  resumeModal: {
    title: string;
    subtitle: string;
    copyBtn: string;
    copiedBtn: string;
    downloadBtn: string;
    closeBtn: string;
    summaryTitle: string;
    skillsTitle: string;
    expTitle: string;
    valueTitle: string;
    eduTitle: string;
    langTitle: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  uz: {
    nav: {
      about: "Haqida",
      skills: "Ko'nikmalar",
      projects: "Loyihalar",
      experience: "Tajriba",
      simulators: "Simulyatorlar",
      contact: "Bog'lanish",
      resumeBtn: "Rezüme (PDF)"
    },
    hero: {
      availabilityBadge: "AI & IoT Specialist · Barcha Hududlarga Ochiq",
      roleTag: "SOFTWARE & HARDWARE ENGINE",
      greeting: "Salom, men",
      name: "Muzaffar Boydadayev",
      title: "AI Engineer · IT Mentor · IoT Specialist",
      bio: "Software va fiziki apparatlar (hardware) o'rtasidagi intellektual ko'prik. Najot Ta'lim va Robbit Akademiyasida mentor sifatida 200+ dan ortiq o'quvchilarni amaliy dasturlash, AI agentlar va robototexnika darajasiga olib chiqqanman.",
      coreTechStack: "Asosiy Texnik Vositalar",
      viewProjects: "Loyihalarim",
      telegramBtn: "Telegram",
      resumeBtn: "Rezüme (PDF)",
      activeStatus: "FAOL MENTOR STATUSI",
      studentsCount: "O'quvchilar",
      experienceCount: "Tajriba",
      projectsCount: "AI & IoT Loyiha",
      photoTabProfile: "Profil Surati",
      photoTabLab: "AI & Hardware Lab"
    },
    about: {
      tag: "Ekspertiza & Tajriba",
      title: "Sun'iy Intellekt va Hardware Birlashgan Nuqtada",
      subtitle: "Dasturlash, mikrokontrollerlar va pedagogik metodologiya sintezi",
      labBadge: "Najot Ta'lim & Robbit Stendi",
      labTitle: "Real Amaliyot va Hardware Laboratoriyasi",
      labDesc: "Ushbu stendda o'quvchilar bilan birgalikda Arduino, ESP32, C++ va LEGO Spike/EV3 mikrokontrollerlarini avtonom AI agentlar va bulutli monitoring dashboardlari bilan bog'laymiz.",
      studentsTaughtLabel: "200+ O'quvchi",
      labLogsLabel: "100% Amaliy Testlar",
      expandImage: "Kengaytirib Ko'rish",
      methodologyTitle: "Muhandislik va AI Injiniring Metodologiyasi",
      methodologyDesc: "Nazariy formulalardan uzoqlashgan holda, dasturlash va robototexnikani real hayotiy misollar orqali tushuntirish. Vibe Coding va AI vositalaridan unumli foydalanishni singdirish.",
      eduTitle: "Oliy Ta'lim",
      eduSubtitle: "Farg'ona Politexnika Instituti",
      eduDesc: "Muhandislik va Avtomatlashtirish Asoslari",
      langTitle: "Tillar",
      availabilityTitle: "Ochiq Hamkorlik",
      availabilityDesc: "Xalqaro va masofaviy (Remote) hamda oflayn loyihalarga ochiq"
    },
    skills: {
      tag: "Texnik Ko'nikmalar",
      title: "Dasturlash, AI va Hardware Stekim",
      subtitle: "Har bir vosita real loyihalarda va ta'lim jarayonida ko'p marotaba sinovdan o'tgan",
      allCategory: "Barchasi",
      aiCategory: "AI & ML",
      backendCategory: "Backend & Web",
      hardwareCategory: "Hardware & IoT",
      designCategory: "UI/UX & Dizayn"
    },
    projects: {
      tag: "Amaliy Ishlar",
      title: "Portfoliodagi Tanlangan Loyihalar",
      subtitle: "AI agentlar, REST API backend va IoT apparat yechimlari",
      allFilter: "Barchasi",
      aiFilter: "AI & Agents",
      backendFilter: "Backend",
      hardwareFilter: "IoT & Hardware",
      designFilter: "UI/UX Design",
      filterAll: "Barcha Loyihalar",
      filterAi: "AI & RAG",
      filterBackend: "Backend & REST API",
      filterHardware: "Hardware & IoT",
      filterDesign: "Dizayn & Metodika",
      metricsLabel: "Natija / Metrika:",
      detailsBtn: "Batafsil Ko'rish",
      modalDescTitle: "Loyiha Tavsifi & Arxitekturasi:",
      modalResultTitle: "Natija va Ko'rsatkich:",
      modalStackTitle: "Qo'llanilgan Texnologiyalar Stacki:",
      modalClose: "Yopish"
    },
    experience: {
      tag: "Mentorlik & Ish Tajribasi",
      title: "Najot Ta'lim va Robbit Akademiyasi",
      subtitle: "2 yildan ortiq davomida yuzlab shogirdlarni yetishtirgan yo'l",
      skillsHeader: "O'rgatilgan & Qo'llanilgan"
    },
    simulators: {
      tag: "Interaktiv Sinov",
      title: "AI & Hardware Jonli Simulyatorlar",
      subtitle: "Brauzerning o'zida AI RAG agenti va ESP32 IoT datchigini ishlatib ko'ring",
      aiSimTitle: "RAG AI Agent Sinov Terazi",
      aiSimDesc: "Savol bering, AI agent hujjatlardan tegishli javobni topib beradi",
      esp32SimTitle: "ESP32 IoT Sensor Dashboard",
      esp32SimDesc: "Real vaqtdagi sensorlar ko'rsatkichlari va Wi-Fi signallari",
      runSimulation: "Simulyatsiyani Boshlash",
      simActive: "Aktiv Sinov Rejimi"
    },
    valueProp: {
      tag: "Nega Aynan Men?",
      title: "Auditoriya va Jamoalarga Beriladigan Qiymat",
      subtitle: "Ta'lim sifati va loyihalar mukammalligi kafolati"
    },
    valueProps: {
      tag: "Nega Aynan Men?",
      title: "Auditoriya va Jamoalarga Beriladigan Qiymat",
      subtitle: "Ta'lim sifati va loyihalar mukammalligi kafolati"
    },
    contact: {
      tag: "Bog'lanish & Muloqot",
      title: "Savollaringiz Bormi? Zudlik Bilan Bog'laning",
      subtitle: "Hamkorlik, mentorlik takliflari va loyihalar uchun ochiqman",
      telegramLabel: "Telegram Username",
      telegramBtn: "Yozish",
      phoneLabel: "Telefon Nomer",
      callBtn: "Qo'ng'iroq",
      emailLabel: "Elektron Pochtasi",
      locationLabel: "Global va Masofaviy Ishlarga Tayyor",
      availabilityTitle: "Joylashuv va Moslashuvchanlik",
      availabilityDesc: "Toshkent shahri. Oflayn o'quv markazlarda mentorlik hamda masofaviy (remote) AI/IoT loyihalarni amalga oshirishga tayyor.",
      copy: "Nusxalash",
      copied: "Nusxalandi!",
      writeMsg: "Yozish",
      callMsg: "Qo'ng'iroq",
      formTitle: "Xabar Yuborish",
      formSubtitle: "To'g'ridan-to'g'ri Muzaffar Boydadayevga taklif yo'llang",
      nameField: "Ismingiz:",
      nameLabel: "Ismingiz:",
      namePlaceholder: "Masalan: Sardor",
      contactField: "Telefon yoki Telegram nick:",
      contactLabel: "Telefon yoki Telegram nick:",
      contactPlaceholder: "+998901234567 yoki @username",
      msgField: "Xabaringiz / Hamkorlik taklifi:",
      messageLabel: "Xabaringiz / Hamkorlik taklifi:",
      msgPlaceholder: "Loyihamizga AI / IoT injeneri va mentor kerak...",
      messagePlaceholder: "Loyihamizga AI / IoT injeneri va mentor kerak...",
      sendBtn: "Xabarni Yuborish",
      sentSuccess: "Xabaringiz Qabul Qilindi!",
      successTitle: "Xabaringiz Qabul Qilindi!",
      sentDesc: "Tez orada siz bilan bog'lanaman. Telegram orqali ham zudlik bilan yozishingiz mumkin.",
      successDesc: "Tashakkur! Muzaffar Boydadayev tez orada siz bilan bog'lanadi."
    },
    footer: {
      tagline: "AI Injiniring, Hardware va Mentorlik Portfoliosi",
      description: "AI Engineer · IT Mentor · Hardware & Robotics Specialist. Najot Ta'lim va Robbit akademiyalarida 200+ o'quvchini amaliy dasturchi darajasiga olib chiqqan.",
      copyright: "Muzaffar Boydadayev. Barcha huquqlar himoyalangan.",
      rights: "Barcha huquqlar himoyalangan.",
      backToTop: "Tepaga",
      scrollTop: "Tepaga",
      remoteStatus: "Toshkent shahri · Oflayn va masofaviy ishlarga tayyor"
    },
    resumeModal: {
      title: "Muzaffar Boydadayev — Rasmiy Rezüme (CV)",
      subtitle: "AI Engineer & IT Mentor Portfoliosiga biriktirilgan",
      copyBtn: "Matnni Nusxalash",
      copiedBtn: "Nusxalandi!",
      downloadBtn: "Chop Etish / PDF",
      closeBtn: "Yopish",
      summaryTitle: "Xulosa va Mutaxassislik",
      skillsTitle: "Texnik Ko'nikmalar & Vositalar",
      expTitle: "Ish va Mentorlik Tajribasi",
      valueTitle: "Auditoriyaga Beriladigan Qiymat",
      eduTitle: "Ta'lim",
      langTitle: "Tillar"
    }
  },

  ru: {
    nav: {
      about: "О себе",
      skills: "Навыки",
      projects: "Проекты",
      experience: "Опыт",
      simulators: "Симуляторы",
      contact: "Контакты",
      resumeBtn: "Резюме (PDF)"
    },
    hero: {
      availabilityBadge: "AI & IoT Специалист · Открыт для всех регионов",
      roleTag: "SOFTWARE & HARDWARE ENGINE",
      greeting: "Привет, я",
      name: "Музаффар Бойдадаев",
      title: "AI Engineer · IT Mentor · IoT Specialist",
      bio: "Интеллектуальный мост между софтом и железом (hardware). Более 2 лет опыта менторства в Najot Ta'lim и Robbit Академии, обучил 200+ студентов программированию, AI агентам и робототехнике.",
      coreTechStack: "Основной Технологический Стек",
      viewProjects: "Проекты",
      telegramBtn: "Telegram",
      resumeBtn: "Резюме (PDF)",
      activeStatus: "АКТИВНЫЙ МЕНТОР СТАТУС",
      studentsCount: "Студентов",
      experienceCount: "Опыт",
      projectsCount: "AI & IoT Проектов",
      photoTabProfile: "Фото Профиля",
      photoTabLab: "AI & Hardware Лаб"
    },
    about: {
      tag: "Экспертиза & Опыт",
      title: "На стыке Искусственного Интеллекта и Hardware",
      subtitle: "Синтез программирования, микроконтроллеров и педагогики",
      labBadge: "Стенд Najot Ta'lim & Robbit",
      labTitle: "Лаборатория Практики и Аппаратных Стендов",
      labDesc: "На этом стенде вместе со студентами связываем микроконтроллеры Arduino, ESP32, C++ и LEGO Spike/EV3 с автономными AI агентами и облачными дашбордами.",
      studentsTaughtLabel: "200+ Обученных",
      labLogsLabel: "100% Практика",
      expandImage: "Увеличить",
      methodologyTitle: "Инженерия и Методология Обучения AI",
      methodologyDesc: "Отказ от сухой теории в пользу реального кода, Vibe Coding и продуктивной работы с AI инструментами.",
      eduTitle: "Высшее Образование",
      eduSubtitle: "Ферганский Политехнический Институт",
      eduDesc: "Основы Инженерии и Автоматизации",
      langTitle: "Языки",
      availabilityTitle: "Открытость к Сотрудничеству",
      availabilityDesc: "Готов к международным, удаленным (Remote) и очным проектам"
    },
    skills: {
      tag: "Технические Навыки",
      title: "Стек Программирования, AI и Hardware",
      subtitle: "Каждый инструмент неоднократно проверен на практике и в обучении",
      allCategory: "Все",
      aiCategory: "AI & ML",
      backendCategory: "Backend & Web",
      hardwareCategory: "Hardware & IoT",
      designCategory: "UI/UX & Дизайн"
    },
    projects: {
      tag: "Практические Работы",
      title: "Избранные Проекты в Портфолио",
      subtitle: "AI агенты, REST API бэкенд и IoT аппаратные решения",
      allFilter: "Все",
      aiFilter: "AI & Agents",
      backendFilter: "Backend",
      hardwareFilter: "IoT & Hardware",
      designFilter: "UI/UX Design",
      filterAll: "Все Проекты",
      filterAi: "AI & RAG",
      filterBackend: "Backend & REST API",
      filterHardware: "Hardware & IoT",
      filterDesign: "Дизайн & Методика",
      metricsLabel: "Метрика:",
      detailsBtn: "Подробнее",
      modalDescTitle: "Описание и Архитектура Проекта:",
      modalResultTitle: "Результат и Метрика:",
      modalStackTitle: "Стек Технологий:",
      modalClose: "Закрыть"
    },
    experience: {
      tag: "Менторство & Опыт",
      title: "Najot Ta'lim и Академия Robbit",
      subtitle: "Путь взращивания сотен квалифицированных специалистов",
      skillsHeader: "Обучено & Использовано"
    },
    simulators: {
      tag: "Интерактивный Тест",
      title: "Живые Симуляторы AI & Hardware",
      subtitle: "Протестируйте AI RAG агента и датчик ESP32 прям в браузере",
      aiSimTitle: "Тест RAG AI Агента",
      aiSimDesc: "Задайте вопрос, AI агент найдет точный ответ в документах",
      esp32SimTitle: "Дашборд IoT Датчика ESP32",
      esp32SimDesc: "Показания датчиков и Wi-Fi сигнал в реальном времени",
      runSimulation: "Запустить Симуляцию",
      simActive: "Активный Симулятор"
    },
    valueProp: {
      tag: "Почему Именно Я?",
      title: "Ценность для Команд и Академий",
      subtitle: "Гарантия высокого качества обучения и разработки"
    },
    valueProps: {
      tag: "Почему Именно Я?",
      title: "Ценность для Команд и Академий",
      subtitle: "Гарантия высокого качества обучения и разработки"
    },
    contact: {
      tag: "Контакты & Связь",
      title: "Есть Вопросы? Свяжитесь Прямо Сейчас",
      subtitle: "Открыт к предложениям о сотрудничестве, менторстве и проектах",
      telegramLabel: "Telegram Никнейм",
      telegramBtn: "Написать",
      phoneLabel: "Номер Телефона",
      callBtn: "Позвонить",
      emailLabel: "Электронная Почта",
      locationLabel: "Готов к Удаленной и Глобальной Работе",
      availabilityTitle: "Локация и Доступность",
      availabilityDesc: "Ташкент. Готов к очному менторству и удаленной разработке AI/IoT решений.",
      copy: "Копировать",
      copied: "Скопировано!",
      writeMsg: "Написать",
      callMsg: "Позвонить",
      formTitle: "Отправить Сообщение",
      formSubtitle: "Направьте предложение напрямую Музаффару Бойдадаеву",
      nameField: "Ваше Имя:",
      nameLabel: "Ваше Имя:",
      namePlaceholder: "Например: Тимур",
      contactField: "Телефон или Telegram:",
      contactLabel: "Телефон или Telegram:",
      contactPlaceholder: "+998901234567 или @username",
      msgField: "Сообщение / Предложение:",
      messageLabel: "Сообщение / Предложение:",
      msgPlaceholder: "Нужен AI / IoT инженер и ментор для проекта...",
      messagePlaceholder: "Нужен AI / IoT инженер и ментор для проекта...",
      sendBtn: "Отправить Сообщение",
      sentSuccess: "Сообщение Получено!",
      successTitle: "Сообщение Получено!",
      sentDesc: "Скоро свяжусь с вами. Вы также можете написать в Telegram.",
      successDesc: "Спасибо! Музаффар Бойдадаев скоро свяжется с вами."
    },
    footer: {
      tagline: "Портфолио AI Инженерии, Hardware и Менторства",
      description: "AI Engineer · IT Mentor · Hardware & Robotics Specialist. Более 200+ обученных студентов в Najot Ta'lim и Robbit.",
      copyright: "Музаффар Бойдадаев. Все права защищены.",
      rights: "Все права защищены.",
      backToTop: "Наверх",
      scrollTop: "Наверх",
      remoteStatus: "Ташкент · Готов к очным и удаленным проектам"
    },
    resumeModal: {
      title: "Музаффар Бойдадаев — Официальное Резюме (CV)",
      subtitle: "Прикреплено к портфолио AI Engineer & IT Mentor",
      copyBtn: "Копировать Текст",
      copiedBtn: "Скопировано!",
      downloadBtn: "Печать / PDF",
      closeBtn: "Закрыть",
      summaryTitle: "Резюме и Специализация",
      skillsTitle: "Технические Навыки",
      expTitle: "Опыт Работы и Менторства",
      valueTitle: "Ценность для Проектов",
      eduTitle: "Образование",
      langTitle: "Языки"
    }
  },

  en: {
    nav: {
      about: "About",
      skills: "Skills",
      projects: "Projects",
      experience: "Experience",
      simulators: "Simulators",
      contact: "Contact",
      resumeBtn: "Resume (PDF)"
    },
    hero: {
      availabilityBadge: "AI & IoT Specialist · Open to Global Projects",
      roleTag: "SOFTWARE & HARDWARE ENGINE",
      greeting: "Hello, I'm",
      name: "Muzaffar Boydadayev",
      title: "AI Engineer · IT Mentor · IoT Specialist",
      bio: "Bridging software intelligence with hardware. Over 2 years of mentoring experience at Najot Ta'lim and Robbit Academy, empowering 200+ students in Python, AI agents, and robotics.",
      coreTechStack: "Core Tech Stack",
      viewProjects: "View Projects",
      telegramBtn: "Telegram",
      resumeBtn: "Resume (PDF)",
      activeStatus: "ACTIVE MENTOR STATUS",
      studentsCount: "Students Taught",
      experienceCount: "Experience",
      projectsCount: "AI & IoT Projects",
      photoTabProfile: "Profile Photo",
      photoTabLab: "AI & Hardware Lab"
    },
    about: {
      tag: "Expertise & Background",
      title: "At the Intersection of AI and Hardware Engineering",
      subtitle: "Synthesizing software development, microcontrollers, and educational pedagogy",
      labBadge: "Najot Ta'lim & Robbit Lab Stand",
      labTitle: "Hands-on Hardware & Robotics Laboratory",
      labDesc: "Connecting Arduino, ESP32, C++, and LEGO Spike/EV3 microcontrollers with autonomous AI agents and cloud dashboards.",
      studentsTaughtLabel: "200+ Students Mentored",
      labLogsLabel: "100% Practical Demos",
      expandImage: "Expand Image",
      methodologyTitle: "Engineering & AI Pedagogy",
      methodologyDesc: "Focusing on practical building rather than dry theory, empowering students with Vibe Coding and AI developer tools.",
      eduTitle: "Higher Education",
      eduSubtitle: "Fergana Polytechnic Institute",
      eduDesc: "Engineering & Automation Fundamentals",
      langTitle: "Languages",
      availabilityTitle: "Global Collaboration",
      availabilityDesc: "Open for global remote and onsite opportunities"
    },
    skills: {
      tag: "Technical Stack",
      title: "Programming, AI, and Hardware Expertise",
      subtitle: "Every tool battle-tested in real-world products and academic mentorship",
      allCategory: "All",
      aiCategory: "AI & ML",
      backendCategory: "Backend & Web",
      hardwareCategory: "Hardware & IoT",
      designCategory: "UI/UX & Design"
    },
    projects: {
      tag: "Portfolio Showcase",
      title: "Featured Real-World Projects",
      subtitle: "Autonomous AI agents, REST APIs, and embedded IoT hardware solutions",
      allFilter: "All",
      aiFilter: "AI & Agents",
      backendFilter: "Backend",
      hardwareFilter: "IoT & Hardware",
      designFilter: "UI/UX Design",
      filterAll: "All Projects",
      filterAi: "AI & RAG",
      filterBackend: "Backend & REST API",
      filterHardware: "Hardware & IoT",
      filterDesign: "Design & Methodology",
      metricsLabel: "Key Metric:",
      detailsBtn: "View Details",
      modalDescTitle: "Project Description & Architecture:",
      modalResultTitle: "Result & Impact:",
      modalStackTitle: "Tech Stack Used:",
      modalClose: "Close"
    },
    experience: {
      tag: "Mentorship & Career",
      title: "Najot Ta'lim & Robbit Academy",
      subtitle: "Empowering hundreds of future developers and robotics enthusiasts",
      skillsHeader: "Taught & Applied"
    },
    simulators: {
      tag: "Interactive Sandbox",
      title: "Live AI & Hardware Simulators",
      subtitle: "Test our RAG AI agent and ESP32 IoT sensor telemetry right inside your browser",
      aiSimTitle: "RAG AI Agent Test Sandbox",
      aiSimDesc: "Ask a question and watch the AI agent query knowledge vectors",
      esp32SimTitle: "ESP32 IoT Sensor Dashboard",
      esp32SimDesc: "Real-time telemetry and Wi-Fi signal simulation",
      runSimulation: "Run Simulation",
      simActive: "Live Active Mode"
    },
    valueProp: {
      tag: "Why Work With Me?",
      title: "Value Delivered to Teams & Academies",
      subtitle: "Guaranteed excellence in education and technical execution"
    },
    valueProps: {
      tag: "Why Work With Me?",
      title: "Value Delivered to Teams & Academies",
      subtitle: "Guaranteed excellence in education and technical execution"
    },
    contact: {
      tag: "Get In Touch",
      title: "Have Questions? Let's Connect",
      subtitle: "Open for consultancy, mentorship roles, and software/hardware projects",
      telegramLabel: "Telegram Username",
      telegramBtn: "Message",
      phoneLabel: "Phone Number",
      callBtn: "Call",
      emailLabel: "Email Address",
      locationLabel: "Available Globally (Remote & Onsite)",
      availabilityTitle: "Location & Flexibility",
      availabilityDesc: "Tashkent. Open for onsite mentoring at educational centers and remote AI/IoT projects.",
      copy: "Copy",
      copied: "Copied!",
      writeMsg: "Message",
      callMsg: "Call",
      formTitle: "Send a Message",
      formSubtitle: "Reach out directly to Muzaffar Boydadayev",
      nameField: "Your Name:",
      nameLabel: "Your Name:",
      namePlaceholder: "e.g. Alex",
      contactField: "Phone or Telegram:",
      contactLabel: "Phone or Telegram:",
      contactPlaceholder: "+123456789 or @username",
      msgField: "Message / Proposal:",
      messageLabel: "Message / Proposal:",
      msgPlaceholder: "We need an AI/IoT Engineer & Mentor...",
      messagePlaceholder: "We need an AI/IoT Engineer & Mentor...",
      sendBtn: "Send Message",
      sentSuccess: "Message Received!",
      successTitle: "Message Received!",
      sentDesc: "I will get back to you shortly. You can also message me on Telegram directly.",
      successDesc: "Thank you! Muzaffar Boydadayev will get back to you shortly."
    },
    footer: {
      tagline: "AI Engineering, Hardware & Mentorship Portfolio",
      description: "AI Engineer · IT Mentor · Hardware & Robotics Specialist. Mentored 200+ students at Najot Ta'lim and Robbit Academy.",
      copyright: "Muzaffar Boydadayev. All rights reserved.",
      rights: "All rights reserved.",
      backToTop: "Back to top",
      scrollTop: "Back to top",
      remoteStatus: "Tashkent · Ready for onsite & remote projects"
    },
    resumeModal: {
      title: "Muzaffar Boydadayev — Official Resume (CV)",
      subtitle: "Attached to AI Engineer & IT Mentor Portfolio",
      copyBtn: "Copy Text",
      copiedBtn: "Copied!",
      downloadBtn: "Print / PDF",
      closeBtn: "Close",
      summaryTitle: "Summary & Core Focus",
      skillsTitle: "Technical Skills & Tools",
      expTitle: "Work & Mentorship Experience",
      valueTitle: "Value Pillars",
      eduTitle: "Education",
      langTitle: "Languages"
    }
  },

  uz_cyrl: {
    nav: {
      about: "Ҳақида",
      skills: "Кўникмалар",
      projects: "Лойиҳалар",
      experience: "Тажриба",
      simulators: "Симуляторлар",
      contact: "Боғланиш",
      resumeBtn: "Резюме (PDF)"
    },
    hero: {
      availabilityBadge: "AI & IoT Специалист · Барча Ҳудудларга Очиқ",
      roleTag: "SOFTWARE & HARDWARE ENGINE",
      greeting: "Салом, мен",
      name: "Музаффар Бойдадаев",
      title: "AI Engineer · IT Mentor · IoT Specialist",
      bio: "Software ва физики аппаратлар (hardware) ўртасидаги интеллектуал кўприк. Нажот Таълим ва Robbit Академиясида ментор сифатида 200+ дан ортиқ ўқувчиларни амалий дастурлаш ва робототехника даражасига олиб чиққанман.",
      coreTechStack: "Асосий Техник Воситалар",
      viewProjects: "Лойиҳаларим",
      telegramBtn: "Telegram",
      resumeBtn: "Резюме (PDF)",
      activeStatus: "ФАОЛ МЕНТОР СТАТУСИ",
      studentsCount: "Ўқувчилар",
      experienceCount: "Тажриба",
      projectsCount: "AI & IoT Лойиҳа",
      photoTabProfile: "Профиль Сурати",
      photoTabLab: "AI & Hardware Лаб"
    },
    about: {
      tag: "Экспертиза & Тажриба",
      title: "Сунъий Интеллект ва Hardware Бирлашган Нуқтада",
      subtitle: "Дастурлаш, микроконтроллерлар ва педагогик методология синтези",
      labBadge: "Нажот Таълим & Robbit Стенди",
      labTitle: "Реал Амалиёт ва Hardware Лабораторияси",
      labDesc: "Ушбу стендда ўқувчилар билан биргаликда Arduino, ESP32, C++ ва LEGO Spike/EV3 микроконтроллерларини автоном AI агентлар ва булутли мониторинг дашбордлари билан боғлаймиз.",
      studentsTaughtLabel: "200+ Ўқувчи",
      labLogsLabel: "100% Амалий Тестлар",
      expandImage: "Кенгайтириб Кўриш",
      methodologyTitle: "Муҳандислик ва AI Инжиниринг Методологияси",
      methodologyDesc: "Назарий формулалардан узоқлашган ҳолда, дастурлаш ва робототехникани реал ҳаётий мисоллар орқали тушунтириш.",
      eduTitle: "Олий Таълим",
      eduSubtitle: "Фарғона Политехника Институти",
      eduDesc: "Муҳандислик ва Автоматлаштириш Асослари",
      langTitle: "Тиллар",
      availabilityTitle: "Очиқ Ҳамкорлик",
      availabilityDesc: "Халқаро ва масофавий (Remote) ҳамда оффлайн лойиҳаларга очиқ"
    },
    skills: {
      tag: "Техник Кўникмалар",
      title: "Дастурлаш, AI ва Hardware Стеким",
      subtitle: "Ҳар бир восита реал лойиҳаларда ва таълим жараёнида кўп маротаба синовдан ўтган",
      allCategory: "Барчаси",
      aiCategory: "AI & ML",
      backendCategory: "Backend & Web",
      hardwareCategory: "Hardware & IoT",
      designCategory: "UI/UX & Дизайн"
    },
    projects: {
      tag: "Амалий Ишлар",
      title: "Портфолиодаги Танланган Лойиҳалар",
      subtitle: "AI агентлар, REST API backend ва IoT аппарат ечимлари",
      allFilter: "Барчаси",
      aiFilter: "AI & Agents",
      backendFilter: "Backend",
      hardwareFilter: "IoT & Hardware",
      designFilter: "UI/UX Design",
      filterAll: "Барча Лойиҳалар",
      filterAi: "AI & RAG",
      filterBackend: "Backend & REST API",
      filterHardware: "Hardware & IoT",
      filterDesign: "Дизайн & Методика",
      metricsLabel: "Натижа / Метрика:",
      detailsBtn: "Батафсил Кўриш",
      modalDescTitle: "Лойиҳа Тавсифи & Архитектураси:",
      modalResultTitle: "Натижа ва Кўрсаткич:",
      modalStackTitle: "Қўлланилган Технологиялар Стеки:",
      modalClose: "Ёпиш"
    },
    experience: {
      tag: "Менторлик & Иш Тажрибаси",
      title: "Нажот Таълим ва Robbit Академияси",
      subtitle: "2 йилдан ортиқ давомида юзлаб шогирдларни етиштирган йўл",
      skillsHeader: "Ўргатилган & Қўлланилган"
    },
    simulators: {
      tag: "Интерактив Синов",
      title: "AI & Hardware Жонли Симуляторлар",
      subtitle: "Браузернинг ўзида AI RAG агенти ва ESP32 IoT датчигини ишлатиб кўринг",
      aiSimTitle: "RAG AI Agent Синов Терази",
      aiSimDesc: "Савол беринг, AI агент ҳужжатлардан тегишли жавобни топиб беради",
      esp32SimTitle: "ESP32 IoT Sensor Dashboard",
      esp32SimDesc: "Реал вақтдаги сенсорлар кўрсаткичлари ва Wi-Fi сигналлари",
      runSimulation: "Симуляцияни Бошлаш",
      simActive: "Актив Синов Режими"
    },
    valueProp: {
      tag: "Нега Айнан Мен?",
      title: "Аудитория ва Жамоаларга Бериладиган Қиймат",
      subtitle: "Таълим сифати ва лойиҳалар мукаммаллиги кафолати"
    },
    valueProps: {
      tag: "Нега Айнан Мен?",
      title: "Аудитория ва Жамоаларга Бериладиган Қиймат",
      subtitle: "Таълим сифати ва лойиҳалар мукаммаллиги кафолати"
    },
    contact: {
      tag: "Боғланиш & Мулоқот",
      title: "Саволларингиз Борми? Зудлик Билан Боғланинг",
      subtitle: "Ҳамкорлик, менторлик таклифлари ва лойиҳалар учун очиқман",
      telegramLabel: "Telegram Username",
      telegramBtn: "Ёзиш",
      phoneLabel: "Телефон Номер",
      callBtn: "Қўнғироқ",
      emailLabel: "Электрон Почтаси",
      locationLabel: "Глобал ва Масофавий Ишларга Тайёр",
      availabilityTitle: "Жойлашув ва Мослашувчанлик",
      availabilityDesc: "Тошкент шаҳри. Оффлайн ўқув марказларда менторлик ҳамда масофавий (remote) AI/IoT лойиҳаларни амалга оширишга тайёр.",
      copy: "Нусхалаш",
      copied: "Нусхаланди!",
      writeMsg: "Ёзиш",
      callMsg: "Қўнғироқ",
      formTitle: "Хабар Юбориш",
      formSubtitle: "Тўғридан-тўғри Музаффар Бойдадаевга таклиф йўлланг",
      nameField: "Исмингиз:",
      nameLabel: "Исмингиз:",
      namePlaceholder: "Масалан: Сардор",
      contactField: "Телефон ёки Telegram nick:",
      contactLabel: "Телефон ёки Telegram nick:",
      contactPlaceholder: "+998901234567 ёки @username",
      msgField: "Хабарингиз / Ҳамкорлик таклифи:",
      messageLabel: "Хабарингиз / Ҳамкорлик таклифи:",
      msgPlaceholder: "Лойиҳамизга AI / IoT инженери ва ментор керак...",
      messagePlaceholder: "Лойиҳамизга AI / IoT инженери ва ментор керак...",
      sendBtn: "Хабарни Юбориш",
      sentSuccess: "Хабарингиз Қабул Қилинди!",
      successTitle: "Хабарингиз Қабул Қилинди!",
      sentDesc: "Тез орада сиз билан боғланаман. Telegram орқали ҳам ёзишингиз мумкин.",
      successDesc: "Ташаккур! Музаффар Бойдадаев тез орада сиз билан боғланади."
    },
    footer: {
      tagline: "AI Инжиниринг, Hardware ва Менторлик Портфолиоси",
      description: "AI Engineer · IT Mentor · Hardware & Robotics Specialist. Нажот Таълим ва Robbit академикаларида 200+ ўқувчини амалий дастурчи даражасига олиб чиққан.",
      copyright: "Музаффар Бойдадаев. Барча ҳуқуқлар ҳимояланган.",
      rights: "Барча ҳуқуқлар ҳимояланган.",
      backToTop: "Тепага",
      scrollTop: "Тепага",
      remoteStatus: "Тошкент шаҳри · Оффлайн ва масофавий ишларга тайёр"
    },
    resumeModal: {
      title: "Музаффар Бойдадаев — Расмий Резюме (CV)",
      subtitle: "AI Engineer & IT Mentor Портфолиосига бириктирилган",
      copyBtn: "Матнни Нусхалаш",
      copiedBtn: "Нусхаланди!",
      downloadBtn: "Чоп Этиш / PDF",
      closeBtn: "Ёпиш",
      summaryTitle: "Хулоса ва Мутахассислик",
      skillsTitle: "Техник Кўникмалар & Воситалар",
      expTitle: "Иш ва Менторлик Тажрибаси",
      valueTitle: "Аудиторияга Бериладиган Қиймат",
      eduTitle: "Таълим",
      langTitle: "Тиллар"
    }
  }
};
