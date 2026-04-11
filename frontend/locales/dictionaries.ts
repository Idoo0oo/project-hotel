export const dictionaries = {
  en: {
    nav: {
      philosophy: "Philosophy",
      rooms: "The Suites",
      amenities: "Amenities",
      location: "Location",
      reserve: "RESERVE"
    },
    hero: {
      beyond: "BEYOND",
      luxury: "LUXURY.",
      subtitle: "Experience true elegance. Sharp, refined, unforgettable luxury."
    },
    philosophy: {
      tag: "Our Philosophy",
      title: "\"THE PINNACLE OF DIAMOND ELEGANCE. A MONUMENT TO ABSOLUTE SUCCESS.\"",
      desc: "Crowning the Gading Serpong skyline since 2018, JHL Solitaire shatters the mundane. Anchored in the 'Panca Krida' vision of founder Jerry Hermawan Lo, this MURI-awarded diamond architectural masterpiece was forged not just to host, but to epitomize the finest experience of living to the fullest. Here, luxury isn't a standard; it's a relentless pursuit of perfection."
    },
    amenities: {
      title1: "Curated",
      title2: "Privileges",
      subtitle: "Exclusive access to JHL Solitaire's world-class realms, forged for profound evasion.",
      items: [
        { title: "Epicurean Symphony", desc: "Savor the uncompromising local and international culinary mastery at Mangan All Day Dining and the regal Royal Eight Chinese Dining." },
        { title: "Acqua Spa Sanctuary", desc: "A transcendent oasis of healing featuring our signature Bamboo Breeze massage and an esoteric Himalayan Salt Room." },
        { title: "Acquaree Kids Journey", desc: "Southeast Asia's pioneering kids' spa. An exclusive sanctuary specifically crafted to indulge the youngest of elites." },
        { title: "Nocturnal Escapades", desc: "Immerse yourself in high-society evenings at Al Gusto Italian Dining or sip healing-inspired alchemy at the Empress China Bar." },
        { title: "The Sky Ballroom", desc: "An architectural marvel suspended above the city, offering 180-degree panoramic skyline views for monumental events." },
        { title: "Elite Bespoke Service", desc: "Our legendary concierge and butler regimens anticipate every nuance of your rhythm, turning unspoken desires into immediate reality." }
      ]
    },
    highlights: {
      items: [
        {
          id: "architecture",
          subtitle: "The Crown Jewel",
          title: "MURI-Awarded Diamond Architecture",
          desc: "A breathtaking feat of engineering and design. The first hotel to feature a spectacular jewel-shaped roof, setting a majestic silhouette against the Serpong skyline.",
          image: "/facade.png"
        },
        {
          id: "spa",
          subtitle: "Pioneering Wellness",
          title: "Acquaree Kids & Acqua Spa",
          desc: "Experience Southeast Asia's first exclusive kids' spa, paired with adult volumetric wellness therapies including our signature volcanic rituals and Himalayan salt rooms.",
          image: "/suite.png"
        },
        {
          id: "dining",
          subtitle: "Epicurean Masterpieces",
          title: "Unrivaled Gastronomy",
          desc: "Five extraordinary culinary destinations. From the global feasts at Mangan All Day Dining to the regal oriental flavors of Royal Eight Chinese Dining, every bite is an event.",
          image: "/deluxe.png"
        }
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
      location: "Lokasi",
      reserve: "PESAN"
    },
    hero: {
      beyond: "BEYOND",
      luxury: "LUXURY.",
      subtitle: "Rasakan keanggunan sejati. Tajam, berkelas, kemewahan yang tak terlupakan."
    },
    philosophy: {
      tag: "Filosofi Kami",
      title: "\"KEMEGAHAN MAHKOTA BERLIAN. MONUMEN MENUJU KESEMPURNAAN ABSOLUT.\"",
      desc: "Menjulang di awan Gading Serpong sejak 2018, JHL Solitaire mendobrak konvensi kemewahan. Terlahir dari perwujudan visi 'Panca Krida' sang pendiri, Jerry Hermawan Lo, mahakarya berarsitektur berlian peraih rekor MURI ini dibangun untuk satu tujuan sakral: memberikan esensi tertinggi dalam menikmati hidup. Di sini, kemewahan bukanlah sekadar standar, melainkan sebuah ikrar tanpa kompromi."
    },
    amenities: {
      title1: "Hak",
      title2: "Istimewa",
      subtitle: "Kunci pelarian eksklusif menuju berbagai alam fasilitas kelas dunia rancangan JHL Solitaire.",
      items: [
        { title: "Simfoni Epikurean", desc: "Nikmati mahakarya kuliner tiada tara melalui sajian internasional di Mangan All Day Dining dan jamuan megah khas Royal Eight Chinese Dining." },
        { title: "Suaka Acqua Spa", desc: "Oasis penyembuhan diri eksoteris yang dilengkapi perawatan paripurna Bamboo Breeze Massage dan kedamaian mutlak di Ruang Garam." },
        { title: "Acquaree Kids Journey", desc: "Fasilitas spa mewah khusus anak pertama di Asia Tenggara. Suaka bermain dan relaksasi untuk memanjakan para pewaris muda Anda." },
        { title: "Eskapisme Nokturnal", desc: "Kuasai kemewahan malam bersama tata swara berkelas klasik Al Gusto Italian Dining atau cicipi alkimia koktail di Empress China Bar." },
        { title: "The Sky Ballroom", desc: "Mahakarya mahkota gantung yang menawarkan pesona panorama angkasa raya 180 derajat. Panggung absolut bagi perayaan seremonial Anda." },
        { title: "Layanan Bespoke Elit", desc: "Dedikasi pelayanan personal tingkat mutlak dari barisan butler kami yang memahami ritme Anda, memenuhi hasrat sebelum satu patah kata pun terucap." }
      ]
    },
    highlights: {
      items: [
        {
          id: "architecture",
          subtitle: "Mahkota Gading Serpong",
          title: "Arsitektur Berlian Peraih MURI",
          desc: "Sebuah mahakarya desain rekayasa absolut. Merupakan hotel pertama yang menorehkan rekor atap berbentuk permata monumental yang menghiasi angkasa.",
          image: "/facade.png"
        },
        {
          id: "spa",
          subtitle: "Inovasi Suaka Relaksasi",
          title: "Acquaree Kids & Acqua Spa",
          desc: "Rasakan kemewahan spa anak pertama dan satu-satunya di Asia Tenggara. Berdampingan dengan fasilitas relaksasi dewasa yang memadukan terapi vulkanik dan kedamaian ruang garam murni.",
          image: "/suite.png"
        },
        {
          id: "dining",
          subtitle: "Simfoni Mahakarya Rasa",
          title: "Gastronomi Tak Tertandingi",
          desc: "Lima destinasi epikurean yang berdiri di kelasnya tersendiri. Dari perpaduan rasa global di Mangan hingga jamuan oriental berkelas di Royal Eight Chinese.",
          image: "/deluxe.png"
        }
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
