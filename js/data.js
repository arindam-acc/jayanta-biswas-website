/* Site content in both languages. Items marked CONFIRM are placeholders to check with the client (see README). */
window.SITE = {
  phone: "+919851728648",
  whatsapp: "919851728648", // CONFIRM: same number on WhatsApp?
  facebook: "https://www.facebook.com/jayanta.biswas.593199",

  services: [
    { icon: "i-scale", bn: { t: "ওজন কমানো", d: "না খেয়ে নয় — সঠিক খাবার, সঠিক সময়ে। ধীরে, স্থায়ীভাবে বাড়তি ওজন কমানোর প্ল্যান।" },
      en: { t: "Weight loss", d: "Not by starving — the right food at the right time. A steady plan to lose extra weight and keep it off." } },
    { icon: "i-trend", bn: { t: "ওজন বাড়ানো", d: "রোগা চেহারা, দুর্বলতা? পুষ্টিকর খাবার আর অভ্যাসে স্বাস্থ্যকর ভাবে ওজন বাড়ান।" },
      en: { t: "Healthy weight gain", d: "Too thin or always tired? Gain weight the healthy way with nourishing food and better habits." } },
    { icon: "i-body", bn: { t: "বডি শেপ-আপ", d: "পেটের মেদ কমিয়ে শরীরের গড়ন ঠিক রাখা — খাবার, জল আর হালকা ব্যায়ামের সঠিক মেলবন্ধন।" },
      en: { t: "Body shape-up", d: "Trim belly fat and tone up — the right mix of food, water and light daily exercise." } },
    { icon: "i-zap", bn: { t: "এনার্জি বাড়ান", d: "সকালে উঠেই ক্লান্ত? ঘুম, জল আর সকালের খাবার ঠিক করে সারাদিন চনমনে থাকুন।" },
      en: { t: "More energy", d: "Tired from the moment you wake up? Fix sleep, water and breakfast and stay active all day." } },
    { icon: "i-users", bn: { t: "গ্রুপ হেলথ সেশন", d: "হেলথ সেন্টারে নিয়মিত সেশন — একসাথে শেখা, একসাথে ভালো থাকা। উৎসাহ পাবেন সবার থেকে।" },
      en: { t: "Group health sessions", d: "Regular sessions at the health centre — learn together, get healthy together, and keep each other going." } },
    { icon: "i-chat", bn: { t: "অনলাইন কোচিং", d: "দূরে থাকেন? ফোন ও হোয়াটসঅ্যাপে প্ল্যান, রোজকার খোঁজখবর আর সাপ্তাহিক রিভিউ।" },
      en: { t: "Online coaching", d: "Live far away? Your plan, daily check-ins and a weekly review over phone and WhatsApp." } }
  ],

  steps: [
    { icon: "i-clip", bn: { t: "ফ্রি বডি চেক", d: "ওজন, BMI ও শরীরের গঠনের প্রাথমিক মূল্যায়ন, আর আপনার লক্ষ্য নিয়ে কথা।" },
      en: { t: "Free body check", d: "A first look at your weight, BMI and body composition, and a talk about your goal." } },
    { icon: "i-leaf", bn: { t: "আপনার প্ল্যান", d: "আপনার বয়স, কাজ আর রুচি মেনে খাবার, জল ও হাঁটাচলার সহজ পরিকল্পনা।" },
      en: { t: "Your plan", d: "A simple food, water and activity plan that fits your age, work and taste." } },
    { icon: "i-chat", bn: { t: "রোজকার সাথ", d: "হোয়াটসঅ্যাপে রোজ খোঁজ, প্রশ্নের উত্তর আর গ্রুপ সেশনে উৎসাহ।" },
      en: { t: "Daily support", d: "A daily check-in on WhatsApp, answers to your questions and motivation in group sessions." } },
    { icon: "i-trend", bn: { t: "নিয়মিত রিভিউ", d: "প্রতি সপ্তাহে মাপজোখ — কী কাজ করছে দেখে প্ল্যান বদলানো।" },
      en: { t: "Regular review", d: "Weekly measurements — see what is working and adjust the plan." } }
  ],

  // CONFIRM: programme names, lengths and what they include
  programs: [
    { tag: { bn: "শুরু করুন", en: "Start here" }, bn: { t: "২১ দিনের কিক-স্টার্ট", d: "নতুন অভ্যাস তৈরির প্রথম ধাপ। বডি চেক, প্ল্যান আর রোজকার ফলো-আপ।" },
      en: { t: "21-day kick-start", d: "The first step to new habits. Body check, a plan and daily follow-up." } },
    { tag: { bn: "সবচেয়ে জনপ্রিয়", en: "Most popular" }, featured: true, bn: { t: "৯০ দিনের ট্রান্সফর্মেশন", d: "ওজন বা গড়নে আসল বদলের জন্য তিন মাসের সম্পূর্ণ গাইডেন্স ও সাপ্তাহিক রিভিউ।" },
      en: { t: "90-day transformation", d: "Three months of full guidance and weekly reviews for a real change in weight or shape." } },
    { tag: { bn: "দীর্ঘমেয়াদি", en: "Long term" }, bn: { t: "মাসিক কোচিং", d: "লক্ষ্যে পৌঁছানোর পর সুস্থ থাকার জন্য মাসিক সাপোর্ট ও গ্রুপ সেশন।" },
      en: { t: "Monthly coaching", d: "Monthly support and group sessions to stay healthy after you reach your goal." } }
  ],

  // Reels from his public Facebook profile (thumbnails saved in assets/img/reels)
  videos: [
    { id: "1611267517133285", img: "r11.jpg", cat: "story", bn: "ক্লায়েন্টের অভিজ্ঞতা", en: "A client shares her experience" },
    { id: "1076692601920617", img: "r12.jpg", cat: "story", bn: "নিজের মুখে বদলের গল্প", en: "Her story of change, in her words" },
    { id: "1030884066696104", img: "r03.jpg", cat: "session", bn: "সুস্থ থাকার সহজ সরল উপায়", en: "The simple way to stay healthy" },
    { id: "1491501141861752", img: "r28.jpg", cat: "session", bn: "আপনি কি একটা ফিট লাইফ চাইছেন?", en: "Do you want a fit life?" },
    { id: "648464234940447", img: "r29.jpg", cat: "session", bn: "হেলথ সেশন", en: "Health session" },
    { id: "1084989380435209", img: "r24.jpg", cat: "session", bn: "আপনি কি সুস্থ হতে তৈরি?", en: "Are you ready to be healthy?" },
    { id: "1151278067491996", img: "r01.jpg", cat: "session", bn: "ফিটনেস লজিক হেলথ সেন্টার", en: "Fitness Logic Health Centre" },
    { id: "1358822582826703", img: "r18.jpg", cat: "event", bn: "হেলথ সেন্টার, রানিগঞ্জ", en: "Health Centre, Raniganj" },
    { id: "1565629261621201", img: "r19.jpg", cat: "event", bn: "আজকের অতিথি বক্তা", en: "Today's guest speaker" },
    { id: "1648133563049326", img: "r23.jpg", cat: "event", bn: "সংবর্ধনা ও স্বাগত", en: "A warm welcome" },
    { id: "1647181536564147", img: "r00.jpg", cat: "event", bn: "ট্রেনিং, কলকাতা", en: "Training in Kolkata" },
    { id: "2087177258600679", img: "r13.jpg", cat: "event", bn: "নতুন পথচলার শুভ সূচনা", en: "An auspicious new beginning" }
  ],

  // Event photos from his public Facebook profile (assets/img)
  gallery: [
    { img: "event-04.jpg", wide: true, bn: "স্বাস্থ্য সচেতনতা সভা", en: "Health awareness meeting" },
    { img: "event-01.jpg", bn: "সম্মাননা প্রদান", en: "Felicitation" },
    { img: "event-03.jpg", bn: "পুষ্পস্তবক দিয়ে বরণ", en: "Welcomed with flowers" },
    { img: "event-11.jpg", wide: true, bn: "মঞ্চে সম্মাননা গ্রহণ", en: "Honoured on stage" },
    { img: "event-05.jpg", bn: "অতিথিদের সাথে", en: "With the guests" },
    { img: "event-02.jpg", bn: "অনুষ্ঠানের মুহূর্ত", en: "At the event" },
    { img: "event-06.jpg", wide: true, bn: "টিমের সাথে", en: "With the team" },
    { img: "event-10.jpg", wide: true, bn: "শ্রোতাদের সাথে আলাপ", en: "Talking with the audience" }
  ],

  // CONFIRM: exact addresses, timings and whether Raniganj is his centre
  centres: [
    { bn: { t: "ফিটনেস লজিক হেলথ সেন্টার, বর্ধমান", a: "খাগড়াগড় মোড়, বর্ধমান — ৭১৩১০৪", h: "সময় জানতে ফোন করুন" },
      en: { t: "Fitness Logic Health Centre, Bardhaman", a: "Khagragarh More, Bardhaman — 713104", h: "Call for timings" },
      map: "https://www.google.com/maps/search/?api=1&query=Khagragarh+More+Bardhaman+713104" },
    { bn: { t: "হেলথ সেন্টার, রানিগঞ্জ", a: "রানিগঞ্জ, পশ্চিম বর্ধমান", h: "সময় জানতে ফোন করুন" },
      en: { t: "Health Centre, Raniganj", a: "Raniganj, Paschim Bardhaman", h: "Call for timings" },
      map: "https://www.google.com/maps/search/?api=1&query=Raniganj+West+Bengal" }
  ],

  goals: [
    { bn: "ওজন কমানো", en: "Weight loss" },
    { bn: "ওজন বাড়ানো", en: "Weight gain" },
    { bn: "বডি শেপ-আপ", en: "Body shape-up" },
    { bn: "এনার্জি বাড়ানো", en: "More energy" },
    { bn: "সার্বিক সুস্থতা", en: "Overall wellness" },
    { bn: "কোচ হতে চাই", en: "I want to become a coach" }
  ],
  centreOpts: [
    { bn: "বর্ধমান — খাগড়াগড় মোড়", en: "Bardhaman — Khagragarh More" },
    { bn: "রানিগঞ্জ", en: "Raniganj" },
    { bn: "অনলাইন / ফোনে", en: "Online / on the phone" }
  ],
  timeOpts: [
    { bn: "সকাল (৭টা – ১১টা)", en: "Morning (7 – 11 am)" },
    { bn: "দুপুর (১১টা – ৪টা)", en: "Afternoon (11 am – 4 pm)" },
    { bn: "সন্ধ্যা (৪টা – ৮টা)", en: "Evening (4 – 8 pm)" },
    { bn: "যেকোনো সময়", en: "Any time" }
  ]
};
