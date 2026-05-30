let isJapanese = false;

const translations = {
  en: {
    nav1: "About", nav2: "Services", nav3: "How It Works",
    nav4: "Destinations", nav5: "Contact Us",
    langBtn: "🇯🇵 日本語",
    heroTag: "🌏 Worldwide Delivery from Japan",
    heroH1: "Bring Your Dream",
    heroEm: "Shiba Inu Home",
    heroDesc: "Safe, reliable, and stress-free international transportation of purebred Shiba Inu puppies from Japan to your doorstep.",
    heroBtnl: "Find Your Puppy →",
    heroBtn2: "How It Works",
    stat1: "Successful Deliveries", stat2: "Happy Owners", stat3: "Countries Served",
    trust1: "ANA Partnership", trust2: "Veterinarian on Staff",
    trust3: "All Paperwork Handled", trust4: "Fully Vaccinated", trust5: "Safe & Stress-Free",
    aboutLabel: "ABOUT US",
    aboutH2: "Japan's Most Trusted Shiba Inu Exporter",
    aboutP1: "We specialize in international transportation of purebred Shiba Inu puppies from Japan. With over a decade of experience and hundreds of successful deliveries, we help families around the world welcome a healthy, happy Shiba Inu into their home.",
    aboutP2: "Our team includes full-time veterinarians, dog trainers, and experienced breeding staff — all dedicated to the health and well-being of every puppy in our care.",
    aboutBtn: "Meet Our Puppies",
    servLabel: "OUR SERVICES",
    servH2: "Everything Taken Care of For You",
    servDesc: "From selecting your puppy to delivery at your door — we handle it all.",
    serv1H: "Carefully Chosen Shelters",
    serv1P: "All shelters are carefully selected and have exhibited at certified exhibitions.",
    serv2H: "Expert Veterinary Care",
    serv2P: "Full-time veterinarians and dog trainers ensure the highest standard of care for every puppy.",
    serv3H: "Vaccinated for Safety",
    serv3P: "Every puppy receives at least two rounds of vaccines before departure for maximum safety.",
    serv4H: "Lower Shipping Costs",
    serv4P: "Our ANA partnership allows us to offer significantly lower shipping fees than competitors.",
    serv5H: "No Paperwork Required",
    serv5P: "Our staff handles all necessary documentation. You don't need to worry about a single form.",
    serv6H: "Ongoing Support",
    serv6P: "We provide continuous support before, during, and after your puppy's arrival at home.",
    howLabel: "HOW IT WORKS",
    howH2: "Your Journey to a Shiba Inu in 3 Simple Steps",
    step1H: "Choose Your Puppy",
    step1P: "Browse our available Shiba Inu puppies and find your perfect match. We'll help you select based on your lifestyle and preferences.",
    step2H: "We Handle Everything",
    step2P: "Our team takes care of all vaccinations, health certificates, export permits, and shipping arrangements with ANA Airlines.",
    step3H: "Welcome Home!",
    step3P: "Your Shiba Inu arrives safely at your local airport. Delivery can be completed in as little as 14 days.",
    pickupLabel: "PICKUP OPTIONS",
    pickup1H: "Option 1: Air Freight from Japan",
    pickup1P: "We handle all arrangements to safely ship your puppy by air from Japan. Your puppy will be ready to start their new life upon arrival.",
    pickup2H: "Option 2: Visit Japan & Bring Them Home",
    pickup2P: "Come to Japan and personally pick up your puppy! We'll bring your puppy to the airport and guide you through the entire process.",
    destLabel: "DESTINATIONS",
    destH2: "We Ship Worldwide",
    destDesc: "Successfully delivered to 15+ countries across 5 continents.",
    destNote: "⚡ North America & Hong Kong: Delivery in as little as 14 days",
    pricingLabel: "PRICING",
    pricingH2: "Find Your Perfect Puppy",
    pricingH3: "Shiba Inu Puppies",
    pricingFrom: "STARTING FROM",
    pricingNote1: "Price varies based on coat color, age, and pedigree.",
    pricingNote2: "Shipping costs depend on your location.",
    pricingBtn: "Get a Quote",
    contactLabel: "CONTACT US",
    contactH2: "Ready to Find Your Shiba Inu?",
    contactDesc: "Reach out through any of these channels and we'll get back to you as soon as possible.",
    contactBtn: "Send Message →",
    label1: "Address", label2: "Email", label3: "Available on",
    form1: "Full Name *", form2: "Email *", form3: "Country *", form4: "Message",
    placeholder1: "Your name", placeholder2: "your@email.com",
    placeholder3: "Your country",
    placeholder4: "Tell us about your interest in a Shiba Inu...",
  },
  ja: {
    nav1: "会社概要", nav2: "サービス", nav3: "ご利用の流れ",
    nav4: "配送先", nav5: "お問い合わせ",
    langBtn: "🇬🇧 English",
    heroTag: "🌏 日本から世界へお届け",
    heroH1: "夢の柴犬を",
    heroEm: "あなたの元へ",
    heroDesc: "日本の純血柴犬を、安全・確実・ストレスなく世界中のご自宅までお届けします。",
    heroBtnl: "子犬を探す →",
    heroBtn2: "ご利用の流れ",
    stat1: "輸送実績", stat2: "オーナー様", stat3: "配送先国",
    trust1: "ANAと提携", trust2: "獣医師常駐",
    trust3: "書類手続き不要", trust4: "ワクチン接種済み", trust5: "安全・安心",
    aboutLabel: "会社概要",
    aboutH2: "日本で最も信頼される柴犬輸出業者",
    aboutP1: "私たちは日本の純血柴犬の国際輸送を専門としています。10年以上の経験と数百件の輸送実績を持ち、世界中のご家族に健康な柴犬をお届けしてきました。",
    aboutP2: "獣医師・ドッグトレーナー・ブリーディングスタッフが常駐し、すべての子犬の健康と幸せを最優先に考えています。",
    aboutBtn: "子犬を見る",
    servLabel: "サービス内容",
    servH2: "すべてお任せください",
    servDesc: "子犬の選定からご自宅への配送まで、すべて私たちがサポートします。",
    serv1H: "厳選されたシェルター",
    serv1P: "提携シェルターはすべて厳選され、認定展示会での実績を持つ信頼できる施設です。",
    serv2H: "専門獣医師によるケア",
    serv2P: "常駐の獣医師とドッグトレーナーが、すべての子犬に最高水準のケアを提供します。",
    serv3H: "ワクチン接種済み",
    serv3P: "出発前に必ず2回以上のワクチン接種を行い、子犬の健康と安全を確保しています。",
    serv4H: "低コストな輸送費",
    serv4P: "ANAとの提携により、他社より大幅に低い輸送費でサービスを提供できます。",
    serv5H: "書類手続き不要",
    serv5P: "必要な書類はすべて当社スタッフが対応します。お客様の手続きは一切不要です。",
    serv6H: "継続的なサポート",
    serv6P: "お迎え前・輸送中・到着後も、継続的にサポートいたします。",
    howLabel: "ご利用の流れ",
    howH2: "3つのステップで柴犬をお迎え",
    step1H: "子犬を選ぶ",
    step1P: "ご用意している柴犬の中から、あなたにぴったりの子犬を選んでください。ライフスタイルに合わせてご提案します。",
    step2H: "すべてお任せ",
    step2P: "ワクチン接種・健康証明書・輸出許可・ANAでの輸送手配まで、すべて当社が対応します。",
    step3H: "お迎え！",
    step3P: "柴犬が安全に空港に到着します。最短14日でのお届けが可能です。",
    pickupLabel: "お引き渡し方法",
    pickup1H: "方法1：航空貨物での輸送",
    pickup1P: "日本から航空便で安全に輸送します。到着後すぐに新しい生活を始められます。",
    pickup2H: "方法2：日本来訪＆持ち帰り",
    pickup2P: "日本に来て直接お引き取りいただけます。空港までお連れし、必要な手続きをご案内します。",
    destLabel: "配送先",
    destH2: "世界中にお届けします",
    destDesc: "5大陸・15カ国以上への配送実績があります。",
    destNote: "⚡ 北米・香港：最短14日でお届け可能",
    pricingLabel: "料金",
    pricingH2: "あなたにぴったりの子犬を",
    pricingH3: "柴犬の子犬",
    pricingFrom: "販売価格（税込）",
    pricingNote1: "毛色・年齢・血統により価格が異なります。",
    pricingNote2: "輸送費はお届け先により変動します。",
    pricingBtn: "見積もりを依頼する",
    contactLabel: "お問い合わせ",
    contactH2: "あなたの柴犬を探しませんか？",
    contactDesc: "お気軽にお問い合わせください。24時間以内にご返信いたします。",
    contactBtn: "メッセージを送る →",
    label1: "住所", label2: "メール", label3: "ご連絡方法",
    form1: "お名前 *", form2: "メールアドレス *", form3: "お住まいの国 *", form4: "メッセージ",
    placeholder1: "山田 太郎", placeholder2: "your@email.com",
    placeholder3: "日本",
    placeholder4: "柴犬に関するご質問・ご要望をお書きください...",
  }
};

function toggleLang() {
  isJapanese = !isJapanese;
  const t = isJapanese ? translations.ja : translations.en;

  // ===== HEADER NAV =====
  const navLinks = document.querySelectorAll("nav a");
  if (navLinks[0]) navLinks[0].textContent = t.nav1;
  if (navLinks[1]) navLinks[1].textContent = t.nav2;
  if (navLinks[2]) navLinks[2].textContent = t.nav3;
  if (navLinks[3]) navLinks[3].textContent = t.nav4;
  if (navLinks[4]) navLinks[4].textContent = t.nav5;
  document.querySelector("#lang-btn").textContent = t.langBtn;

  // ===== HERO =====
  document.querySelector(".hero-tag").textContent = t.heroTag;
  document.querySelector(".hero h1").childNodes[0].textContent = t.heroH1 + " ";
  document.querySelector(".hero h1 em").textContent = t.heroEm;
  document.querySelector(".hero-desc").textContent = t.heroDesc;
  document.querySelectorAll(".hero-btns a")[0].textContent = t.heroBtnl;
  document.querySelectorAll(".hero-btns a")[1].textContent = t.heroBtn2;
  const stats = document.querySelectorAll(".stat span");
  if (stats[0]) stats[0].textContent = t.stat1;
  if (stats[1]) stats[1].textContent = t.stat2;
  if (stats[2]) stats[2].textContent = t.stat3;

  // ===== TRUST =====
  const trustItems = document.querySelectorAll(".trust-item p");
  if (trustItems[0]) trustItems[0].textContent = t.trust1;
  if (trustItems[1]) trustItems[1].textContent = t.trust2;
  if (trustItems[2]) trustItems[2].textContent = t.trust3;
  if (trustItems[3]) trustItems[3].textContent = t.trust4;
  if (trustItems[4]) trustItems[4].textContent = t.trust5;

  // ===== ABOUT =====
  document.querySelector("#about .section-label").textContent = t.aboutLabel;
  document.querySelector("#about h2").textContent = t.aboutH2;
  const aboutPs = document.querySelectorAll(".about-content > p");
  if (aboutPs[0]) aboutPs[0].textContent = t.aboutP1;
  if (aboutPs[1]) aboutPs[1].textContent = t.aboutP2;
  document.querySelector(".about-content .btn").textContent = t.aboutBtn;

  // ===== SERVICES =====
  document.querySelector("#services .section-label").textContent = t.servLabel;
  document.querySelector("#services h2").textContent = t.servH2;
  document.querySelector("#services .section-desc").textContent = t.servDesc;
  const servH = document.querySelectorAll(".service-card h3");
  const servP = document.querySelectorAll(".service-card p");
  if (servH[0]) servH[0].textContent = t.serv1H;
  if (servP[0]) servP[0].textContent = t.serv1P;
  if (servH[1]) servH[1].textContent = t.serv2H;
  if (servP[1]) servP[1].textContent = t.serv2P;
  if (servH[2]) servH[2].textContent = t.serv3H;
  if (servP[2]) servP[2].textContent = t.serv3P;
  if (servH[3]) servH[3].textContent = t.serv4H;
  if (servP[3]) servP[3].textContent = t.serv4P;
  if (servH[4]) servH[4].textContent = t.serv5H;
  if (servP[4]) servP[4].textContent = t.serv5P;
  if (servH[5]) servH[5].textContent = t.serv6H;
  if (servP[5]) servP[5].textContent = t.serv6P;

  // ===== HOW IT WORKS =====
  document.querySelector("#how .section-label").textContent = t.howLabel;
  document.querySelector("#how h2").textContent = t.howH2;
  const stepH = document.querySelectorAll(".step-content h3");
  const stepP = document.querySelectorAll(".step-content p");
  if (stepH[0]) stepH[0].textContent = t.step1H;
  if (stepP[0]) stepP[0].textContent = t.step1P;
  if (stepH[1]) stepH[1].textContent = t.step2H;
  if (stepP[1]) stepP[1].textContent = t.step2P;
  if (stepH[2]) stepH[2].textContent = t.step3H;
  if (stepP[2]) stepP[2].textContent = t.step3P;

  // Pickup options
  const pickupLabel = document.querySelector(".pickup-options .section-label");
  if (pickupLabel) pickupLabel.textContent = t.pickupLabel;
  const pickupH = document.querySelectorAll(".pickup-card h3");
  const pickupP = document.querySelectorAll(".pickup-card p");
  if (pickupH[0]) pickupH[0].textContent = t.pickup1H;
  if (pickupP[0]) pickupP[0].textContent = t.pickup1P;
  if (pickupH[1]) pickupH[1].textContent = t.pickup2H;
  if (pickupP[1]) pickupP[1].textContent = t.pickup2P;

  // ===== DESTINATIONS =====
  document.querySelector("#destinations .section-label").textContent = t.destLabel;
  document.querySelector("#destinations h2").textContent = t.destH2;
  document.querySelector("#destinations .section-desc").textContent = t.destDesc;
  const destNote = document.querySelector(".dest-note p");
  if (destNote) destNote.innerHTML = t.destNote;

  // ===== PRICING =====
  document.querySelector(".pricing .section-label").textContent = t.pricingLabel;
  document.querySelector(".pricing h2").textContent = t.pricingH2;
  document.querySelector(".pricing-left h3").textContent = t.pricingH3;
  document.querySelector(".price-from").textContent = t.pricingFrom;
  const priceNotes = document.querySelectorAll(".price-note");
  if (priceNotes[0]) priceNotes[0].textContent = t.pricingNote1;
  if (priceNotes[1]) priceNotes[1].textContent = t.pricingNote2;
  document.querySelector(".pricing-left .btn").textContent = t.pricingBtn;

  // ===== CONTACT =====
  document.querySelector("#contact .section-label").textContent = t.contactLabel;
  document.querySelector("#contact h2").textContent = t.contactH2;
  document.querySelector("#contact .section-desc").textContent = t.contactDesc;
  document.querySelector(".contact-form .btn").textContent = t.contactBtn;

  // Contact labels
  const contactStrongs = document.querySelectorAll(".contact-item strong");
  if (contactStrongs[0]) contactStrongs[0].textContent = t.label1;
  if (contactStrongs[1]) contactStrongs[1].textContent = t.label2;
  if (contactStrongs[2]) contactStrongs[2].textContent = t.label3;

  // Form labels & placeholders
  const formLabels = document.querySelectorAll(".form-group label");
  if (formLabels[0]) formLabels[0].textContent = t.form1;
  if (formLabels[1]) formLabels[1].textContent = t.form2;
  if (formLabels[2]) formLabels[2].textContent = t.form3;
  if (formLabels[3]) formLabels[3].textContent = t.form4;

  const formInputs = document.querySelectorAll(".form-group input");
  if (formInputs[0]) formInputs[0].placeholder = t.placeholder1;
  if (formInputs[1]) formInputs[1].placeholder = t.placeholder2;
  if (formInputs[2]) formInputs[2].placeholder = t.placeholder3;

  const textarea = document.querySelector(".form-group textarea");
  if (textarea) textarea.placeholder = t.placeholder4;
}

function toggleMenu() {
  document.getElementById('mobileNav').classList.toggle('open');
}

function handleSubmit(event) {
  event.preventDefault();
  document.querySelector('.contact-form').style.display = 'none';
  document.getElementById('success-msg').style.display = 'block';
}