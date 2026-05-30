let isJapanese = false;

const translations = {
  en: {
    // Header
    nav1: "About", nav2: "Services", nav3: "How It Works",
    nav4: "Destinations", nav5: "Contact Us",
    langBtn: "🇯🇵 日本語",
    // Hero
    heroTag: "🌏 Worldwide Delivery from Japan",
    heroH1: "Bring Your Dream",
    heroEm: "Shiba Inu Home",
    heroDesc: "Safe, reliable, and stress-free international transportation of purebred Shiba Inu puppies from Japan to your doorstep.",
    heroBtnl: "Find Your Puppy →",
    heroBtn2: "How It Works",
    stat1: "Successful Deliveries",
    stat2: "Happy Owners",
    stat3: "Countries Served",
    // Trust
    trust1: "ANA Partnership", trust2: "Veterinarian on Staff",
    trust3: "All Paperwork Handled", trust4: "Fully Vaccinated",
    trust5: "Safe & Stress-Free",
    // About
    aboutLabel: "ABOUT US",
    aboutH2: "Japan's Most Trusted Shiba Inu Exporter",
    aboutP1: "We specialize in international transportation of purebred Shiba Inu puppies from Japan.",
    aboutBtn: "Meet Our Puppies",
    // Services
    servLabel: "OUR SERVICES",
    servH2: "Everything Taken Care of For You",
    // How
    howLabel: "HOW IT WORKS",
    howH2: "Your Journey to a Shiba Inu in 3 Simple Steps",
    // Contact
    contactLabel: "CONTACT US",
    contactH2: "Ready to Find Your Shiba Inu?",
    contactBtn: "Send Message →",
  },
  ja: {
    // Header
    nav1: "会社概要", nav2: "サービス", nav3: "ご利用の流れ",
    nav4: "配送先", nav5: "お問い合わせ",
    langBtn: "🇬🇧 English",
    // Hero
    heroTag: "🌏 日本から世界へお届け",
    heroH1: "夢の柴犬を",
    heroEm: "あなたの元へ",
    heroDesc: "日本の純血柴犬を、安全・確実・ストレスなく世界中のご自宅までお届けします。",
    heroBtnl: "子犬を探す →",
    heroBtn2: "ご利用の流れ",
    stat1: "輸送実績",
    stat2: "オーナー様",
    stat3: "配送先国",
    // Trust
    trust1: "ANAと提携", trust2: "獣医師常駐",
    trust3: "書類手続き不要", trust4: "ワクチン接種済み",
    trust5: "安全・安心",
    // About
    aboutLabel: "会社概要",
    aboutH2: "日本で最も信頼される柴犬輸出業者",
    aboutP1: "私たちは日本の純血柴犬の国際輸送を専門としています。",
    aboutBtn: "子犬を見る",
    // Services
    servLabel: "サービス内容",
    servH2: "すべてお任せください",
    // How
    howLabel: "ご利用の流れ",
    howH2: "3つのステップで柴犬をお迎え",
    // Contact
    contactLabel: "お問い合わせ",
    contactH2: "あなたの柴犬を探しませんか？",
    contactBtn: "メッセージを送る →",
  }
};

function toggleLang() {
  isJapanese = !isJapanese;
  const t = isJapanese ? translations.ja : translations.en;

  // Header nav
  document.querySelectorAll("nav a")[0].textContent = t.nav1;
  document.querySelectorAll("nav a")[1].textContent = t.nav2;
  document.querySelectorAll("nav a")[2].textContent = t.nav3;
  document.querySelectorAll("nav a")[3].textContent = t.nav4;
  document.querySelectorAll("nav a")[4].textContent = t.nav5;
  document.querySelector("#lang-btn").textContent = t.langBtn;

  // Hero
  document.querySelector(".hero-tag").textContent = t.heroTag;
  document.querySelector(".hero h1").childNodes[0].textContent = t.heroH1 + " ";
  document.querySelector(".hero h1 em").textContent = t.heroEm;
  document.querySelector(".hero-desc").textContent = t.heroDesc;
  document.querySelectorAll(".hero-btns a")[0].textContent = t.heroBtnl;
  document.querySelectorAll(".hero-btns a")[1].textContent = t.heroBtn2;
  document.querySelectorAll(".stat span")[0].textContent = t.stat1;
  document.querySelectorAll(".stat span")[1].textContent = t.stat2;
  document.querySelectorAll(".stat span")[2].textContent = t.stat3;

  // Trust
  const trustItems = document.querySelectorAll(".trust-item p");
  trustItems[0].textContent = t.trust1;
  trustItems[1].textContent = t.trust2;
  trustItems[2].textContent = t.trust3;
  trustItems[3].textContent = t.trust4;
  trustItems[4].textContent = t.trust5;

  // About
  document.querySelector("#about .section-label").textContent = t.aboutLabel;
  document.querySelector("#about h2").textContent = t.aboutH2;
  document.querySelector(".about-content p").textContent = t.aboutP1;
  document.querySelector(".about-content .btn").textContent = t.aboutBtn;

  // Services
  document.querySelector("#services .section-label").textContent = t.servLabel;
  document.querySelector("#services h2").textContent = t.servH2;

  // How
  document.querySelector("#how .section-label").textContent = t.howLabel;
  document.querySelector("#how h2").textContent = t.howH2;

  // Contact
  document.querySelector("#contact .section-label").textContent = t.contactLabel;
  document.querySelector("#contact h2").textContent = t.contactH2;
  document.querySelector(".contact-form .btn").textContent = t.contactBtn;
}