export type Lang = "en" | "sw";

export type IndustrySolution = {
  id: string;
  label: string;
  slug: string;
  problem: string;
  solution: string;
  divisions: string[];
  ctaLabel: string;
};

export const INDUSTRY_SOLUTIONS: Record<Lang, IndustrySolution[]> = {
  en: [
    {
      id: "retail",
      label: "Retail & distribution",
      slug: "retail-ecommerce",
      problem:
        "Paper sales books, stock discrepancies across branches and delayed daily cashflow visibility.",
      solution:
        "Fast BMS point-of-sale, live multi-branch stock tracking, automated supplier alerts and online store sync.",
      divisions: ["Software Development", "Web Development", "Business Automation"],
      ctaLabel: "Talk about retail systems",
    },
    {
      id: "startups",
      label: "Startups & founders",
      slug: "hospitality-tourism",
      problem:
        "Validating a digital product quickly without fragmented freelancers or inconsistent UI craft.",
      solution:
        "Product positioning, interactive UI/UX prototypes, launch websites and production-ready MVP software built by one studio.",
      divisions: ["UI/UX Design", "Web Development", "Software Development"],
      ctaLabel: "Talk about your launch",
    },
    {
      id: "smes",
      label: "SMEs",
      slug: "retail-ecommerce",
      problem:
        "Manual customer follow-ups, scattered spreadsheets and websites that fail to win buyer trust.",
      solution:
        "Practical websites paired with tailored invoicing, stock, CRM and WhatsApp notification workflows.",
      divisions: ["Web Development", "Business Automation", "Creative Design & Branding"],
      ctaLabel: "Talk about SME digitalisation",
    },
    {
      id: "education",
      label: "Education",
      slug: "education",
      problem:
        "Fee reconciliation bottlenecks, slow exam result publishing and fragmented parent communication.",
      solution:
        "Structured school portals, automated SMS fee reminders, student records and clear institutional websites.",
      divisions: ["Software Development", "Web Development", "Business Automation"],
      ctaLabel: "Talk about education platforms",
    },
    {
      id: "professional",
      label: "Professional organisations",
      slug: "finance-saccos",
      problem:
        "Member record silos, manual reporting cycles and outdated public digital documentation.",
      solution:
        "Member portals, transparent ledger tracking for SACCOs and associations, plus authoritative brand systems.",
      divisions: ["Software Development", "Creative Design & Branding", "Business Hardware & IT"],
      ctaLabel: "Talk about member systems",
    },
    {
      id: "growing",
      label: "Growing companies",
      slug: "real-estate",
      problem:
        "Operational tools that outgrow spreadsheets as new branches, teams and customer channels open.",
      solution:
        "Connected multi-department systems, office networking, hardware sourcing and custom automation pipelines.",
      divisions: ["Business Automation", "Software Development", "Business Hardware & IT"],
      ctaLabel: "Talk about scaling operations",
    },
    {
      id: "international",
      label: "International clients",
      slug: "hospitality-tourism",
      problem:
        "Coordinating East African hospitality, NGO or commercial launches cleanly across borders and time zones.",
      solution:
        "Dedicated remote collaboration, transparent milestone tracking, multi-currency commerce and local payment integration.",
      divisions: ["Web Development", "UI/UX Design", "Digital Marketing & Growth"],
      ctaLabel: "Talk about cross-border projects",
    },
  ],
  sw: [
    {
      id: "retail",
      label: "Maduka & usambazaji",
      slug: "retail-ecommerce",
      problem:
        "Daftari za mauzo za karatasi, upotevu wa bidhaa stoo na kukosa ripoti za haraka za matawi.",
      solution:
        "Mfumo wa BMS na POS unaofuatilia mauzo, stoo mubashara kwa matawi yote na tahadhari za bidhaa kupungua.",
      divisions: ["Software Development", "Web Development", "Business Automation"],
      ctaLabel: "Zungumza kuhusu mfumo wa biashara",
    },
    {
      id: "startups",
      label: "Waanzilishi & Startups",
      slug: "hospitality-tourism",
      problem:
        "Kujenga bidhaa ya kidijitali kwa haraka bila kupoteza ubora wa muundo wala kutawanya timu.",
      solution:
        "Mwonekano imara wa chapa, mifano ya UI/UX, tovuti ya uzinduzi na programu imara kutoka studio moja.",
      divisions: ["UI/UX Design", "Web Development", "Software Development"],
      ctaLabel: "Zungumza kuhusu uzinduzi wako",
    },
    {
      id: "smes",
      label: "Biashara ndogo & kati (SMEs)",
      slug: "retail-ecommerce",
      problem:
        "Ufuatiliaji mgumu wa wateja, mafaili yaliyotawanyika na tovuti zisizoleta imani kwa wanunuzi.",
      solution:
        "Tovuti za kisasa pamoja na mifumo rahisi ya ankara, wateja na taarifa za moja kwa moja za WhatsApp.",
      divisions: ["Web Development", "Business Automation", "Creative Design & Branding"],
      ctaLabel: "Zungumza kuhusu kuboresha biashara",
    },
    {
      id: "education",
      label: "Elimu & shule",
      slug: "education",
      problem:
        "Ucheleweshaji wa ufuatiliaji wa ada, matokeo ya mitihani na mawasiliano kati ya shule na wazazi.",
      solution:
        "Mifumo ya usimamizi wa shule, SMS za ada otomatiki, kumbukumbu za wanafunzi na tovuti za taasisi.",
      divisions: ["Software Development", "Web Development", "Business Automation"],
      ctaLabel: "Zungumza kuhusu mifumo ya elimu",
    },
    {
      id: "professional",
      label: "Taasisi & SACCOs",
      slug: "finance-saccos",
      problem:
        "Kumbukumbu za wanachama zilizotawanyika na ripoti zinazochukua muda mrefu kuandaliwa.",
      solution:
        "Mifumo ya uwazi ya akiba, mikopo na ripoti kwa SACCOs na vyama vya kitaaluma pamoja na chapa bora.",
      divisions: ["Software Development", "Creative Design & Branding", "Business Hardware & IT"],
      ctaLabel: "Zungumza kuhusu mifumo ya taasisi",
    },
    {
      id: "growing",
      label: "Kampuni zinazokua",
      slug: "real-estate",
      problem:
        "Mifumo ya zamani kulemewa kadri matawi mapya, wafanyakazi na wateja wanavyoongezeka.",
      solution:
        "Kuunganisha idara zote kwenye mfumo mmoja, mtandao imara wa ofisi, vifaa vya IT na michakato otomatiki.",
      divisions: ["Business Automation", "Software Development", "Business Hardware & IT"],
      ctaLabel: "Zungumza kuhusu ukuaji wa mfumo",
    },
    {
      id: "international",
      label: "Wateja wa kimataifa",
      slug: "hospitality-tourism",
      problem:
        "Kuratibu miradi ya utalii, mashirika au biashara Afrika Mashariki kutoka nchi mbalimbali kwa ufanisi.",
      solution:
        "Ushirikiano wa karibu mtandaoni, hatua za mradi zilizo wazi, malipo ya kimataifa na muunganisho wa ndani.",
      divisions: ["Web Development", "UI/UX Design", "Digital Marketing & Growth"],
      ctaLabel: "Zungumza kuhusu mradi wa kimataifa",
    },
  ],
};

export const UI_COPY = {
  en: {
    nav: {
      websites: "Websites",
      tools: "Tools",
      inspiration: "Inspiration",
      work: "Work",
      services: "Services",
      about: "About",
      contact: "Contact",
      startProject: "Start a project",
      menu: "Menu",
      close: "Close",
      search: "Search",
      searchPlaceholder: "Search websites, creative tools, JoyVite, services...",
      servicesMegaEyebrow: "MAGALAS SERVICE DIVISIONS",
      servicesMegaAll: "Explore All Services",
      websitesMegaEyebrow: "MAGALAS CREATIVE PLATFORM — WEBSITES",
      toolsMegaEyebrow: "MAGALAS MOTION LAB — CREATIVE TOOLS",
    },
    mobileBar: {
      startProject: "Start a project",
      whatsapp: "WhatsApp",
    },
    bottomSheet: {
      included: "Included capabilities",
      deliverables: "Core deliverables",
      startProject: "Start a project",
      openPage: "Full division page",
      close: "Close",
    },
    contact: {
      eyebrow: "Direct Contact",
      headingLines: ["Let's build", "something that works", "for your business."],
      intro:
        "Tell us about your project, product or operational challenge — our team replies directly within 24 hours.",
      emailDesk: "Email Desk",
      copyEmail: "Copy Email",
      copied: "Copied ✓",
      whatsappLabel: "Direct WhatsApp & Phone",
      chat: "Chat",
      locationLabel: "Studio Location",
      locationText: "Tanzania · Working with clients internationally",
      replies: "Replies < 24h",
      placeholderNote: "Placeholder contact channels for demo — update in production.",
      socialsLabel: "Connect Online",
      formKicker: "Project Inquiry",
      formHeading: "Share your brief",
      nameLabel: "Your Name *",
      emailLabel: "Email Address *",
      phoneLabel: "Phone or WhatsApp (Optional)",
      servicesLegend: "Services needed",
      timelineLegend: "Target timeline",
      briefLabel: "Tell us about your project, goals or challenge",
      submit: "Send Inquiry",
      submitting: "Sending inquiry...",
      sentTitlePrefix: "Inquiry prepared,",
      sentBody:
        "Thank you for reaching out. We have recorded your brief and prepared a copy for instant follow-up on WhatsApp at",
      continueWa: "Continue on WhatsApp",
      sendAnother: "Send another inquiry",
      nameError: "Please enter your name.",
      emailError: "Please enter a valid email address.",
      rateLimitError: "Too many submissions sent quickly. Please wait a few minutes or chat on WhatsApp.",
      genericError: "Could not send right now. Please try WhatsApp or email directly.",
    },
    footer: {
      tagline: "Technology Designed Around Your Business.",
      signature: "Build. Innovate. Grow.",
      backToTop: "Back to Top ↑",
      colMagalas: "MAGALAS",
      colExplore: "Explore",
      colServices: "Services",
      colConnect: "Connect",
      about: "About",
      approach: "Our Approach",
      insights: "Insights",
      industries: "Industries",
      websites: "Websites",
      work: "Our Work",
      inspiration: "Inspiration",
      tools: "Tools",
      contact: "Contact",
      rights: "All rights reserved.",
      privacy: "Privacy Policy",
      terms: "Terms",
    },
  },
  sw: {
    nav: {
      websites: "Tovuti",
      tools: "Zana",
      inspiration: "Ubunifu",
      work: "Kazi Zetu",
      services: "Huduma",
      about: "Kuhusu",
      contact: "Mawasiliano",
      startProject: "Anza mradi",
      menu: "Menyu",
      close: "Funga",
      search: "Tafuta",
      searchPlaceholder: "Tafuta tovuti, zana, JoyVite, huduma...",
      servicesMegaEyebrow: "IDARA SITA ZA HUDUMA ZA MAGALAS",
      servicesMegaAll: "Tazama Huduma Zote",
      websitesMegaEyebrow: "JUKWAA LA UBUNIFU LA MAGALAS — TOVUTI",
      toolsMegaEyebrow: "MAABARA YA MWENDO YA MAGALAS — ZANA",
    },
    mobileBar: {
      startProject: "Anza mradi",
      whatsapp: "WhatsApp",
    },
    bottomSheet: {
      included: "Huduma zilizojumuishwa",
      deliverables: "Matokeo makuu",
      startProject: "Anza mradi",
      openPage: "Fungua ukurasa wa huduma",
      close: "Funga",
    },
    contact: {
      eyebrow: "Mawasiliano ya Moja kwa Moja",
      headingLines: ["Tujenge mfumo", "unaofanya kazi kwa", "biashara yako."],
      intro:
        "Tuambie kuhusu mradi, bidhaa au changamoto ya biashara yako — timu yetu hujibu ndani ya saa 24.",
      emailDesk: "Barua Pepe",
      copyEmail: "Nakili Barua Pepe",
      copied: "Imenakiliwa ✓",
      whatsappLabel: "WhatsApp & Simu ya Moja kwa Moja",
      chat: "Tuma Ujumbe",
      locationLabel: "Studio Yetu",
      locationText: "Tanzania · Tunafanya kazi na wateja kimataifa",
      replies: "Majibu < saa 24",
      placeholderNote: "Maelezo ya mawasiliano ya mfano — badilisha kabla ya uzinduzi.",
      socialsLabel: "Mitandao ya Kijamii",
      formKicker: "Maelezo ya Mradi",
      formHeading: "Tushirikishe lengo lako",
      nameLabel: "Jina Lako *",
      emailLabel: "Barua Pepe *",
      phoneLabel: "Namba ya Simu / WhatsApp (Si lazima)",
      servicesLegend: "Huduma unazohitaji",
      timelineLegend: "Muda unaopanga",
      briefLabel: "Eleza kwa ufupi kuhusu mradi au malengo yako",
      submit: "Tuma Maombi",
      submitting: "Inatuma maombi...",
      sentTitlePrefix: "Maombi yameandaliwa,",
      sentBody:
        "Asante kwa kuwasiliana nasi. Tumepokea muhtasari wako — unaweza pia kuendelea moja kwa moja WhatsApp au kupitia",
      continueWa: "Endelea WhatsApp",
      sendAnother: "Tuma ujumbe mwingine",
      nameError: "Tafadhali weka jina lako.",
      emailError: "Tafadhali weka barua pepe sahihi.",
      rateLimitError: "Umetuma maombi mengi kwa haraka. Subiri dakika chache au tumia WhatsApp.",
      genericError: "Haikuweza kutuma sasa hivi. Tafadhali jaribu WhatsApp au barua pepe.",
    },
    footer: {
      tagline: "Teknolojia Iliyobuniwa Kuzunguka Biashara Yako.",
      signature: "Jenga. Buni. Kua.",
      backToTop: "Rudi Juu ↑",
      colMagalas: "MAGALAS",
      colExplore: "Gundua",
      colServices: "Huduma",
      colConnect: "Wasiliana",
      about: "Kuhusu",
      approach: "Mfumo Wetu",
      insights: "Makala",
      industries: "Sekta",
      websites: "Tovuti",
      work: "Kazi Zetu",
      inspiration: "Ubunifu",
      tools: "Zana",
      contact: "Mawasiliano",
      rights: "Haki zote zimehifadhiwa.",
      privacy: "Faragha",
      terms: "Masharti",
    },
  },
} as const;
