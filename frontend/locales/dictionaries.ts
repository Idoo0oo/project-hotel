export const dictionaries = {
  en: {
    nav: {
      philosophy: "Philosophy",
      rooms: "The Suites",
      amenities: "Amenities",
      reserve: "RESERVE"
    },
    hero: {
      beyond: "BEYOND",
      luxury: "LUXURY.",
      subtitle: "Experience true elegance. Sharp, refined, unforgettable luxury."
    },
    philosophy: {
      tag: "Our Philosophy",
      title: "\"A SANCTUARY OF SHARP ELEGANCE AMIDST THE CHAOS OF TOMORROW.\"",
      desc: "Founded in 2026, JHL Solitaire Gading Serpong breaks the mold of traditional hospitality. We stripped away the unnecessary, the rounded, and the predictable. What remains is a raw, unapologetic dedication to perfection serving the world's most discerning individuals. Every sharp edge, every beam of light, and every thread of linen is curated to defy average and redefine opulence."
    },
    amenities: {
      title1: "Curated",
      title2: "Privileges",
      subtitle: "Exclusive access to world-class facilities designed for the ultimate evasion from the mundane.",
      items: [
        { title: "Michelin Gastronomy", desc: "Three exclusive in-house restaurants led by global award-winning executive chefs." },
        { title: "Holistic Obsidian Spa", desc: "A subterranean wellness sanctuary featuring volcanic rock therapies and plunge pools." },
        { title: "24/7 Elite Butler", desc: "Personalized assistance that anticipates your every need before you even speak it." },
      ]
    },
    location: {
      tag: "The Destination",
      title: "Prestigious Enclave",
      desc: "Strategically positioned in the golden triangle of Gading Serpong. JHL Solitaire offers seamless access to the city's most elite convention centers, lifestyle hubs, and direct toll gate connections to Soekarno-Hatta International Airport."
    },
    rooms: {
      title1: "The",
      title2: "Residences",
      tag: "Select your sanctuary",
      start: "Starting from",
      night: "/Night",
      book: "Book Now",
      empty: "Database empty or backend offline. No rooms available."
    },
    footer: {
      desc: "Redefining luxury with precision, geometry, and exclusive guest services. Member of the elite world hotel collection since 2026.",
      exp: "Experiences",
      expItems: ["The Residences", "Gastronomy & Dining", "Wellness Sanctuary", "Private Events"],
      sup: "Support",
      supItems: ["Contact Concierge", "Privacy Policy", "Terms of Reservation", "Accessibility"],
      news: "The Serenade Circle",
      newsDesc: "Subscribe to access unlisted suites, private culinary events, and complimentary upgrades.",
      placeholder: "YOUR EMAIL ADDRESS",
      submit: "Submit",
      rights: "© 2026 JHL SOLITAIRE GADING SERPONG. ALL RIGHTS RESERVED."
    },
    dbOverrides: {
      hotelDesc: "A 5-star masterpiece hotel presenting mesmerizing luxury. Situated in the heart of Gading Serpong, adjacent to the prestigious ICE convention and renowned shopping centers.",
      rooms: {
        "room-js-01": "An elegant 35 sqm room designed as a peaceful retreat, featuring breathtaking views of the Tangerang skyline and signature plush bedding.",
        "room-js-02": "A spacious 45 sqm layout distinguished by impressive double-faced windows, providing guests with expansive and natural panoramic views.",
        "room-js-03": "Ideal for families or business travelers needing extra space, this 56 sqm suite features a luxurious separate living room.",
        "room-js-04": "Designed for guests seeking high-end luxury (129 sqm). Includes a long dining table, an executive work desk, and a large standalone bathtub.",
        "room-js-05": "The most expansive accommodation (227 sqm), offering the absolute pinnacle of luxurious living with uncompromising premium amenities and skyline views."
      } as Record<string, string>
    }
  },
  id: {
    nav: {
      philosophy: "Filosofi",
      rooms: "Daftar Kamar",
      amenities: "Fasilitas",
      reserve: "PESAN"
    },
    hero: {
      beyond: "BEYOND",
      luxury: "LUXURY.",
      subtitle: "Rasakan keanggunan sejati. Tajam, berkelas, kemewahan yang tak terlupakan."
    },
    philosophy: {
      tag: "Filosofi Kami",
      title: "\"TEMPAT SUCI DENGAN KEANGGUNAN TAJAM DI TENGAH KEKACAUAN ESOK HARI.\"",
      desc: "Didirikan pada tahun 2026, JHL Solitaire Gading Serpong mendobrak batasan keramahan tradisional. Kami menyingkirkan elemen yang tidak perlu, membulat, dan dapat ditebak. Yang tersisa hanyalah dedikasi murni tak tertandingi pada kesempurnaan. Setiap sudut tajam, setiap pendaran cahaya, dirancang untuk melawan hal-hal standar dan mendefinisikan ulang makna kemewahan."
    },
    amenities: {
      title1: "Hak",
      title2: "Istimewa",
      subtitle: "Akses eksklusif menuju fasilitas kelas dunia yang diciptakan khusus untuk merelaksasikan diri dari rutinitas.",
      items: [
        { title: "Sajian Bintang Michelin", desc: "Tiga restoran internal eksklusif yang secara spesifik dipimpin oleh Executive Chef peraih penghargaan global." },
        { title: "Spa Holistik Obsidian", desc: "Pusat kebugaran eksoteris bawah tanah dengan terapi pijat batu vulkanik dan kolam rendam alam." },
        { title: "Butler Pribadi 24 Jam", desc: "Asisten pribadi kelas VIP yang sigap mengantisipasi segala kebutuhan Anda sebelum Anda memintanya." },
      ]
    },
    location: {
      tag: "Kawasan",
      title: "Jantung Prestisius",
      desc: "Berada tepat di tengah segitiga emas Gading Serpong. JHL Solitaire menawarkan akses absolut ke pusat konvensi elit (ICE), pusat gaya hidup, hingga koneksi jalan tol langsung ke Bandara Internasional Soekarno-Hatta."
    },
    rooms: {
      title1: "Ruang",
      title2: "Kediaman",
      tag: "Pilih Tempat Suci Anda",
      start: "Mulai dari",
      night: "/Malam",
      book: "Pesan Sekarang",
      empty: "Database kosong atau backend sedang terputus."
    },
    footer: {
      desc: "Mendefinisikan ulang batas kemewahan dengan presisi layaknya arsitektur. Anggota utama Koleksi Hotel Elit Dunia sejak 2026.",
      exp: "Pengalaman",
      expItems: ["Ruang Kediaman", "Gastronomi & Santap", "Suaka Kebugaran Spa", "Acara Privat"],
      sup: "Bantuan",
      supItems: ["Hubungi Pramutamu", "Kebijakan Privasi", "Syarat dan Ketentuan", "Aksesibilitas"],
      news: "Lingkar Eksklusif",
      newsDesc: "Daftarkan surel Anda untuk mendapatkan penawaran tipe kamar tersembunyi dan pengalaman privasi penuh.",
      placeholder: "ALAMAT EMAIL ANDA",
      submit: "Daftar",
      rights: "© 2026 JHL SOLITAIRE GADING SERPONG. HAK CIPTA DILINDUNGI."
    },
    dbOverrides: {
      hotelDesc: "", // Kosongkan agar mengambil langsung dari Database
      rooms: {} as Record<string, string>
    }
  }
};
