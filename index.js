'use strict';

// Har bir mahsulot uchun aniq nomiga mos tasdiqlangan haqiqiy rasm URL manzillari va ishonchli zaxira manbalari
const PERFUMES = [
  // ================= ERKAKLAR ATIRLARI =================
  {
    id: 'dior-sauvage',
    name: 'Dior Sauvage',
    brand: 'Christian Dior',
    category: 'erkaklar',
    categoryLabel: 'Erkaklar atiri',
    basePrice: 1650000,
    oldPrice: 1950000,
    discount: 15,
    rating: 4.9,
    reviewsCount: 342,
    isBestseller: true,
    isNew: false,
    image: 'https://fimgs.net/mdimg/perfume/375x500.31861.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=700&q=80',
    description: 'Kalabriya bergamoti va ambroksanning yorqin, yangi hamda kuchli uyg‘unligi. Zamonaviy va o‘ziga ishongan erkaklar uchun afsonaviy tanlov.',
    notes: {
      top: 'Kalabriya bergamoti, Qora murch',
      middle: 'Sichuan qalampiri, Lavanda, Pushti qalampir, Vetiver',
      base: 'Ambroksan, Oq kedr, Labdanum'
    }
  },
  {
    id: 'bleu-de-chanel',
    name: 'Bleu de Chanel',
    brand: 'Chanel',
    category: 'erkaklar',
    categoryLabel: 'Erkaklar atiri',
    basePrice: 1890000,
    oldPrice: 2200000,
    discount: 14,
    rating: 4.9,
    reviewsCount: 298,
    isBestseller: true,
    isNew: false,
    image: 'https://fimgs.net/mdimg/perfume/375x500.25967.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=700&q=80',
    description: 'Erkinlik va nafislik timsoli. Sitrusli tetiklik va chuqur yog‘ochli akkordlarning mukammal muvozanati.',
    notes: {
      top: 'Greypfrut, Limon, Yalpiz, Pushti qalampir',
      middle: 'Zanjabil, Muskat yong‘og‘i, Yasmin',
      base: 'Tutatqi, Vetiver, Kedr, Sandal daraxti, Patchuli'
    }
  },
  {
    id: 'creed-aventus',
    name: 'Creed Aventus',
    brand: 'Creed',
    category: 'erkaklar',
    categoryLabel: 'Erkaklar atiri',
    basePrice: 3650000,
    oldPrice: 4300000,
    discount: 15,
    rating: 5.0,
    reviewsCount: 415,
    isBestseller: true,
    isNew: false,
    image: 'https://fimgs.net/mdimg/perfume/375x500.9828.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=700&q=80',
    description: 'Kuch, muvaffaqiyat va yetakchilik ramzi bo‘lgan qirollik parfyumi. Ananas, qayin tutuni va eman moxining betakror shleyfi.',
    notes: {
      top: 'Ananas, Bergamot, Qora smorodina, Olma',
      middle: 'Qayin daraxti, Patchuli, Marokash yasmini, Atirgul',
      base: 'Mushk, Eman moxi, Ambergris, Vanil'
    }
  },
  {
    id: 'giorgio-armani-acqua-di-gio',
    name: 'Giorgio Armani Acqua di Gio',
    brand: 'Giorgio Armani',
    category: 'erkaklar',
    categoryLabel: 'Erkaklar atiri',
    basePrice: 1380000,
    oldPrice: 1650000,
    discount: 16,
    rating: 4.8,
    reviewsCount: 224,
    isBestseller: false,
    isNew: false,
    image: 'https://fimgs.net/mdimg/perfume/375x500.410.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=700&q=80',
    description: 'O‘rta yer dengizi shabadasi, dengiz to‘lqinlari va quyoshli sitruslarning sof va yengil uyg‘unligi.',
    notes: {
      top: 'Laym, Limon, Bergamot, Yasmin, Apelsin',
      middle: 'Dengiz notalari, Shaftoli, Freziya, Rozmarin',
      base: 'Oq mushk, Kedr, Eman moxi, Amber'
    }
  },
  {
    id: 'versace-eros',
    name: 'Versace Eros',
    brand: 'Versace',
    category: 'erkaklar',
    categoryLabel: 'Erkaklar atiri',
    basePrice: 1250000,
    oldPrice: 1520000,
    discount: 18,
    rating: 4.8,
    reviewsCount: 267,
    isBestseller: false,
    isNew: false,
    image: 'https://fimgs.net/mdimg/perfume/375x500.16657.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=700&q=80',
    description: 'Ehtiros va joziba uyg‘unligi. Yangi yalpiz barglari, yashil olma va Madagaskar vanilining yorqin kompozitsiyasi.',
    notes: {
      top: 'Yalpiz, Yashil olma, Limon',
      middle: 'Tonka loviyasi, Ambroksan, Geranium',
      base: 'Madagaskar vanili, Virjiniya kedri, Vetiver, Eman moxi'
    }
  },
  {
    id: 'paco-rabanne-1-million',
    name: 'Paco Rabanne 1 Million',
    brand: 'Paco Rabanne',
    category: 'erkaklar',
    categoryLabel: 'Erkaklar atiri',
    basePrice: 1290000,
    oldPrice: 1580000,
    discount: 18,
    rating: 4.7,
    reviewsCount: 245,
    isBestseller: false,
    isNew: false,
    image: 'https://fimgs.net/mdimg/perfume/375x500.3747.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=700&q=80',
    description: 'Oltin quyma ko‘rinishidagi mashhur flakon va dolchin, charm hamda amberning issiq, jozibador ifori.',
    notes: {
      top: 'Qizil mandarin, Greypfrut, Yalpiz',
      middle: 'Dolchin, Achchiq ziravorlar, Atirgul',
      base: 'Amber, Charm, Yog‘och notalari, Hind patchulisi'
    }
  },
  {
    id: 'yves-saint-laurent-y',
    name: 'Yves Saint Laurent Y',
    brand: 'Yves Saint Laurent',
    category: 'erkaklar',
    categoryLabel: 'Erkaklar atiri',
    basePrice: 1590000,
    oldPrice: 1850000,
    discount: 14,
    rating: 4.8,
    reviewsCount: 189,
    isBestseller: false,
    isNew: true,
    image: 'https://fimgs.net/mdimg/perfume/375x500.50757.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=700&q=80',
    description: 'Maqsad sari intiluvchi zamonaviy avlod erkaklari uchun shalfey, zanjabil va quyuq yog‘och notalari.',
    notes: {
      top: 'Olma, Zanjabil, Bergamot',
      middle: 'Shalfey, Archagul mevalari, Geranium',
      base: 'Amberwood, Tonka loviyasi, Kedr, Vetiver'
    }
  },
  {
    id: 'tom-ford-oud-wood',
    name: 'Tom Ford Oud Wood',
    brand: 'Tom Ford',
    category: 'erkaklar',
    categoryLabel: 'Erkaklar atiri',
    basePrice: 3150000,
    oldPrice: 3600000,
    discount: 13,
    rating: 4.9,
    reviewsCount: 276,
    isBestseller: true,
    isNew: false,
    image: 'https://fimgs.net/mdimg/perfume/375x500.1826.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=700&q=80',
    description: 'Noyob ud daraxti, kardamon, sandal va vanilning aristokratik va sirli sharqona uyg‘unligi.',
    notes: {
      top: 'Kardamon, Pushti daraxt, Xitoy qalampiri',
      middle: 'Ud daraxti (Agarwood), Sandal daraxti, Vetiver',
      base: 'Tonka loviyasi, Vanil, Amber'
    }
  },
  {
    id: 'hugo-boss-bottled',
    name: 'Hugo Boss Bottled',
    brand: 'Hugo Boss',
    category: 'erkaklar',
    categoryLabel: 'Erkaklar atiri',
    basePrice: 1090000,
    oldPrice: 1320000,
    discount: 17,
    rating: 4.7,
    reviewsCount: 174,
    isBestseller: false,
    isNew: false,
    image: 'https://fimgs.net/mdimg/perfume/375x500.383.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=700&q=80',
    description: 'Klassik erkaklar uslubining ajralmas qismi. Qizil olma, dolchin va sandal daraxtining nafis uyg‘unligi.',
    notes: {
      top: 'Olma, Olxo‘ri, Limon, Bergamot',
      middle: 'Dolchin, Mahogany daraxti, Chinnigul',
      base: 'Vanil, Sandal daraxti, Kedr, Vetiver'
    }
  },
  {
    id: 'jean-paul-gaultier-le-male',
    name: 'Jean Paul Gaultier Le Male',
    brand: 'Jean Paul Gaultier',
    category: 'erkaklar',
    categoryLabel: 'Erkaklar atiri',
    basePrice: 1340000,
    oldPrice: 1590000,
    discount: 16,
    rating: 4.8,
    reviewsCount: 211,
    isBestseller: false,
    isNew: false,
    image: 'https://fimgs.net/mdimg/perfume/375x500.430.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=700&q=80',
    description: 'Lavanda, yalpiz va issiq vanilning o‘ziga xos kontrastli kompozitsiyasi.',
    notes: {
      top: 'Lavanda, Yalpiz, Kardamon, Bergamot',
      middle: 'Dolchin, Apelsin guli, Zira',
      base: 'Vanil, Tonka loviyasi, Amber, Sandal daraxti'
    }
  },
  {
    id: 'parfums-de-marly-layton',
    name: 'Parfums de Marly Layton',
    brand: 'Parfums de Marly',
    category: 'erkaklar',
    categoryLabel: 'Erkaklar atiri',
    basePrice: 3290000,
    oldPrice: 3850000,
    discount: 15,
    rating: 4.9,
    reviewsCount: 164,
    isBestseller: false,
    isNew: true,
    image: 'https://fimgs.net/mdimg/perfume/375x500.39314.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=700&q=80',
    description: 'Qirollik saroylaridan ilhomlangan niş parfyum. Olma, kardamon, vanil va guayak yog‘ochining hashamatli shleyfi.',
    notes: {
      top: 'Olma, Lavanda, Bergamot, Mandarin',
      middle: 'Geranium, Binafsha, Yasmin',
      base: 'Vanil, Kardamon, Sandal daraxti, Qalampir, Guayak yog‘ochi'
    }
  },
  {
    id: 'giorgio-armani-stronger-with-you-intensely',
    name: 'Armani Stronger With You Intensely',
    brand: 'Giorgio Armani',
    category: 'erkaklar',
    categoryLabel: 'Erkaklar atiri',
    basePrice: 1540000,
    oldPrice: 1820000,
    discount: 15,
    rating: 4.9,
    reviewsCount: 230,
    isBestseller: false,
    isNew: true,
    image: 'https://fimgs.net/mdimg/perfume/375x500.52802.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=700&q=80',
    description: 'Karamel, dolchin, kashtan va zamshning iliq, shirin va juda barqaror kechki kompozitsiyasi.',
    notes: {
      top: 'Pushti qalampir, Archagul, Binafsha',
      middle: 'Toffee karameli, Dolchin, Lavanda, Shalfey',
      base: 'Vanil, Tonka loviyasi, Amber, Zamsh'
    }
  },

  // ================= AYOLLAR ATIRLARI =================
  {
    id: 'chanel-no-5',
    name: 'Chanel No. 5',
    brand: 'Chanel',
    category: 'ayollar',
    categoryLabel: 'Ayollar atiri',
    basePrice: 1980000,
    oldPrice: 2350000,
    discount: 16,
    rating: 4.9,
    reviewsCount: 388,
    isBestseller: true,
    isNew: false,
    image: 'https://fimgs.net/mdimg/perfume/375x500.40069.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&w=700&q=80',
    description: 'Dunyo parfyumeriya tarixidagi eng mashhur afsona. May atirguli, yasmin va aldegidlarning abadiy nafisligi.',
    notes: {
      top: 'Aldegidlar, Ilang-ilang, Neroli, Bergamot, Shaftoli',
      middle: 'Iris, Yasmin, Atirgul, Marvaridgul',
      base: 'Sandal daraxti, Vanil, Eman moxi, Vetiver, Patchuli'
    }
  },
  {
    id: 'dior-jadore',
    name: "Dior J'adore",
    brand: 'Christian Dior',
    category: 'ayollar',
    categoryLabel: 'Ayollar atiri',
    basePrice: 1790000,
    oldPrice: 2100000,
    discount: 15,
    rating: 4.9,
    reviewsCount: 312,
    isBestseller: true,
    isNew: false,
    image: 'https://fimgs.net/mdimg/perfume/375x500.210.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=700&q=80',
    description: 'Oltin quyosh nurlari kabi jozibali gulli buket. Damashq atirguli, sambak yasmini va nokning nozik uyg‘unligi.',
    notes: {
      top: 'Nok, Qovun, Magnoliya, Shaftoli, Mandarin',
      middle: 'Yasmin, Marvaridgul, Tuberoza, Freziya, Atirgul',
      base: 'Mushk, Vanil, Kedr, Maymunjon'
    }
  },
  {
    id: 'lancome-la-vie-est-belle',
    name: 'Lancôme La Vie Est Belle',
    brand: 'Lancôme',
    category: 'ayollar',
    categoryLabel: 'Ayollar atiri',
    basePrice: 1580000,
    oldPrice: 1920000,
    discount: 18,
    rating: 4.8,
    reviewsCount: 284,
    isBestseller: false,
    isNew: false,
    image: 'https://fimgs.net/mdimg/perfume/375x500.14982.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&w=700&q=80',
    description: 'Baxt va hayot go‘zalligini madh etuvchi shirin, gurman va gulli parfyum. Iris, praline va vanil shleyfi.',
    notes: {
      top: 'Qora smorodina, Nok',
      middle: 'Iris, Yasmin, Apelsin guli',
      base: 'Praline shokoladi, Vanil, Patchuli, Tonka loviyasi'
    }
  },
  {
    id: 'yves-saint-laurent-libre',
    name: 'Yves Saint Laurent Libre',
    brand: 'Yves Saint Laurent',
    category: 'ayollar',
    categoryLabel: 'Ayollar atiri',
    basePrice: 1720000,
    oldPrice: 2050000,
    discount: 16,
    rating: 4.9,
    reviewsCount: 329,
    isBestseller: true,
    isNew: false,
    image: 'https://fimgs.net/mdimg/perfume/375x500.56077.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=700&q=80',
    description: 'Erkin va dadil ayollar ifori. Frantsuz lavandasi, Marokash apelsin guli va Madagaskar vanilining oltin uyg‘unligi.',
    notes: {
      top: 'Lavanda, Mandarin, Qora smorodina, Petitgreyn',
      middle: 'Lavanda, Apelsin guli, Yasmin',
      base: 'Madagaskar vanili, Mushk, Kedr, Ambergris'
    }
  },
  {
    id: 'carolina-herrera-good-girl',
    name: 'Carolina Herrera Good Girl',
    brand: 'Carolina Herrera',
    category: 'ayollar',
    categoryLabel: 'Ayollar atiri',
    basePrice: 1620000,
    oldPrice: 1980000,
    discount: 18,
    rating: 4.8,
    reviewsCount: 295,
    isBestseller: false,
    isNew: false,
    image: 'https://fimgs.net/mdimg/perfume/375x500.39681.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&w=700&q=80',
    description: 'Mashhur baland poshnali tufli shaklidagi flakon. Tuberoza, kakao, qahva va tonka loviyasining sirli uyg‘unligi.',
    notes: {
      top: 'Bodom, Qahva, Bergamot, Limon',
      middle: 'Tuberoza, Sambak yasmini, Apelsin guli, Atirgul',
      base: 'Tonka loviyasi, Kakao, Vanil, Praline, Sandal daraxti'
    }
  },
  {
    id: 'gucci-bloom',
    name: 'Gucci Bloom',
    brand: 'Gucci',
    category: 'ayollar',
    categoryLabel: 'Ayollar atiri',
    basePrice: 1490000,
    oldPrice: 1750000,
    discount: 15,
    rating: 4.7,
    reviewsCount: 182,
    isBestseller: false,
    isNew: false,
    image: 'https://fimgs.net/mdimg/perfume/375x500.44894.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=700&q=80',
    description: 'Gullab-yashnayotgan bahor bog‘i. Tabiiy tuberoza, yasmin va Rangoon creeper gulining sof hidi.',
    notes: {
      top: 'Yasmin kurtaklari',
      middle: 'Tuberoza',
      base: 'Rangoon creeper (Kiskvalis)'
    }
  },
  {
    id: 'versace-bright-crystal',
    name: 'Versace Bright Crystal',
    brand: 'Versace',
    category: 'ayollar',
    categoryLabel: 'Ayollar atiri',
    basePrice: 1180000,
    oldPrice: 1450000,
    discount: 19,
    rating: 4.8,
    reviewsCount: 256,
    isBestseller: false,
    isNew: false,
    image: 'https://fimgs.net/mdimg/perfume/375x500.632.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&w=700&q=80',
    description: 'Billurdek musaffo, yengil va romantik gulli-mevali atir. Anor, pion va lotus gulining mayin uyg‘unligi.',
    notes: {
      top: 'Yuzu, Anor, Muz akkordi',
      middle: 'Pion, Lotus, Magnoliya',
      base: 'Mushk, Mahogany daraxti, Amber'
    }
  },
  {
    id: 'valentino-donna-born-in-roma',
    name: 'Valentino Donna Born in Roma',
    brand: 'Valentino',
    category: 'ayollar',
    categoryLabel: 'Ayollar atiri',
    basePrice: 1760000,
    oldPrice: 2080000,
    discount: 15,
    rating: 4.9,
    reviewsCount: 204,
    isBestseller: false,
    isNew: true,
    image: 'https://fimgs.net/mdimg/perfume/375x500.55805.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=700&q=80',
    description: 'Rim hashamati va zamonaviy nafosat. Qora smorodina, uch xil yasmin va Burbon vanilining jozibali uyg‘unligi.',
    notes: {
      top: 'Qora smorodina, Pushti qalampir, Bergamot',
      middle: 'Yasmin, Sambak yasmini, Choy yasmini',
      base: 'Burbon vanili, Kaşmeran, Guayak yog‘ochi'
    }
  },
  {
    id: 'burberry-her',
    name: 'Burberry Her',
    brand: 'Burberry',
    category: 'ayollar',
    categoryLabel: 'Ayollar atiri',
    basePrice: 1520000,
    oldPrice: 1840000,
    discount: 17,
    rating: 4.8,
    reviewsCount: 219,
    isBestseller: false,
    isNew: false,
    image: 'https://fimgs.net/mdimg/perfume/375x500.51694.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&w=700&q=80',
    description: 'London ruhidagi mevali-gurman kompozitsiya. Qulupnay, malina, maymunjon va qaymoqli vanil notalari.',
    notes: {
      top: 'Qulupnay, Malina, Maymunjon, Olcha, Qora smorodina',
      middle: 'Binafsha, Yasmin',
      base: 'Mushk, Vanil, Kaşmeran, Eman moxi, Amber'
    }
  },
  {
    id: 'viktor-rolf-flowerbomb',
    name: 'Viktor & Rolf Flowerbomb',
    brand: 'Viktor & Rolf',
    category: 'ayollar',
    categoryLabel: 'Ayollar atiri',
    basePrice: 1690000,
    oldPrice: 2020000,
    discount: 16,
    rating: 4.8,
    reviewsCount: 193,
    isBestseller: false,
    isNew: false,
    image: 'https://fimgs.net/mdimg/perfume/375x500.1460.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=700&q=80',
    description: 'Minglab gullarning portlashi: orxideya, freziya, atirgul va patchulining boy, jozibali shleyfi.',
    notes: {
      top: 'Choy, Bergamot, Osmanthus',
      middle: 'Orxideya, Yasmin, Atirgul, Freziya, Apelsin guli',
      base: 'Patchuli, Mushk, Vanil'
    }
  },
  {
    id: 'parfums-de-marly-delina',
    name: 'Parfums de Marly Delina',
    brand: 'Parfums de Marly',
    category: 'ayollar',
    categoryLabel: 'Ayollar atiri',
    basePrice: 3390000,
    oldPrice: 3950000,
    discount: 14,
    rating: 5.0,
    reviewsCount: 247,
    isBestseller: false,
    isNew: true,
    image: 'https://fimgs.net/mdimg/perfume/375x500.43871.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&w=700&q=80',
    description: 'Zamonaviy niş parfyumeriya durdonasi. Turk atirguli, lichi, ravoch va kaşmeranning unutilmas nafisligi.',
    notes: {
      top: 'Lichi, Ravoch, Bergamot, Muskat yong‘og‘i',
      middle: 'Turk atirguli, Pion, Mushk, Petaliya, Vanil',
      base: 'Kaşmeran, Kedr, Tutatqi, Vetiver'
    }
  },

  // ================= UNISEKS ATIRLAR =================
  {
    id: 'mfk-baccarat-rouge-540',
    name: 'Maison Francis Kurkdjian Baccarat Rouge 540',
    brand: 'Maison Francis Kurkdjian',
    category: 'uniseks',
    categoryLabel: 'Uniseks atir',
    basePrice: 3890000,
    oldPrice: 4650000,
    discount: 16,
    rating: 5.0,
    reviewsCount: 512,
    isBestseller: true,
    isNew: false,
    image: 'https://fimgs.net/mdimg/perfume/375x500.33519.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=700&q=80',
    description: 'Jahon parfyumeriyasining mutlaq shoh asari. Za’faron, ambergris va archa smolasining billurdek shaffof va uzoq saqlanuvchi shleyfi.',
    notes: {
      top: 'Za’faron, Yasmin',
      middle: 'Amberwood, Ambergris',
      base: 'Archa smolasi, Oq kedr'
    }
  },
  {
    id: 'tom-ford-lost-cherry',
    name: 'Tom Ford Lost Cherry',
    brand: 'Tom Ford',
    category: 'uniseks',
    categoryLabel: 'Uniseks atir',
    basePrice: 3450000,
    oldPrice: 4100000,
    discount: 16,
    rating: 4.9,
    reviewsCount: 334,
    isBestseller: true,
    isNew: false,
    image: 'https://fimgs.net/mdimg/perfume/375x500.51411.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=700&q=80',
    description: 'Pishgan qora olcha, achchiq bodom likyori va Peru balzamining hashamatli, shirin va jozibali kompozitsiyasi.',
    notes: {
      top: 'Achchiq bodom, Qora olcha, Olcha likyori',
      middle: 'Olcha, Olxo‘ri, Turk atirguli, Sambak yasmini',
      base: 'Tonka loviyasi, Vanil, Peru balzami, Dolchin, Sandal daraxti'
    }
  },
  {
    id: 'byredo-gypsy-water',
    name: 'Byredo Gypsy Water',
    brand: 'Byredo',
    category: 'uniseks',
    categoryLabel: 'Uniseks atir',
    basePrice: 2590000,
    oldPrice: 2990000,
    discount: 13,
    rating: 4.8,
    reviewsCount: 178,
    isBestseller: false,
    isNew: false,
    image: 'https://fimgs.net/mdimg/perfume/375x500.3575.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=700&q=80',
    description: 'Erkin sayohat va tabiat bilan uyg‘unlik. Qarag‘ay ignalari, archagul, tutatqi va iliq vanilning nozik ifori.',
    notes: {
      top: 'Archagul, Limon, Bergamot, Qalampir',
      middle: 'Qarag‘ay ignalari, Tutatqi, Iris ildizi',
      base: 'Sandal daraxti, Vanil, Amber'
    }
  },
  {
    id: 'le-labo-santal-33',
    name: 'Le Labo Santal 33',
    brand: 'Le Labo',
    category: 'uniseks',
    categoryLabel: 'Uniseks atir',
    basePrice: 2950000,
    oldPrice: 3450000,
    discount: 14,
    rating: 4.9,
    reviewsCount: 263,
    isBestseller: false,
    isNew: false,
    image: 'https://fimgs.net/mdimg/perfume/375x500.12201.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=700&q=80',
    description: 'Nyu-Yorkning kult niş parfyumi. Avstraliya sandali, papirus, kardamon va yumshoq charmning o‘ziga xos imzosi.',
    notes: {
      top: 'Binafsha, Kardamon',
      middle: 'Iris, Ambroksan',
      base: 'Sandal daraxti, Kedr, Charm, Papirus'
    }
  },
  {
    id: 'jo-malone-wood-sage-sea-salt',
    name: 'Jo Malone Wood Sage & Sea Salt',
    brand: 'Jo Malone London',
    category: 'uniseks',
    categoryLabel: 'Uniseks atir',
    basePrice: 1850000,
    oldPrice: 2150000,
    discount: 14,
    rating: 4.8,
    reviewsCount: 205,
    isBestseller: false,
    isNew: false,
    image: 'https://fimgs.net/mdimg/perfume/375x500.25529.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=700&q=80',
    description: 'Britaniya sohillarining shamoli, dengiz tuzi va mineral shalfeyning tabiiy, tetiklantiruvchi uyg‘unligi.',
    notes: {
      top: 'Ambretta urug‘i',
      middle: 'Dengiz tuzi',
      base: 'Shalfey, Dengiz o‘tlari, Greypfrut'
    }
  },
  {
    id: 'maison-margiela-replica-by-the-fireplace',
    name: 'Maison Margiela Replica By the Fireplace',
    brand: 'Maison Margiela',
    category: 'uniseks',
    categoryLabel: 'Uniseks atir',
    basePrice: 1920000,
    oldPrice: 2280000,
    discount: 16,
    rating: 4.9,
    reviewsCount: 241,
    isBestseller: false,
    isNew: true,
    image: 'https://fimgs.net/mdimg/perfume/375x500.31623.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=700&q=80',
    description: 'Qishki oqshomda kamin yonida qovurilgan kashtan, tutunli yog‘och va shirin vanilning shinam va iliq xotirasi.',
    notes: {
      top: 'Chinnigul, Pushti qalampir, Apelsin guli',
      middle: 'Kashtan, Guayak yog‘ochi, Archa',
      base: 'Vanil, Peru balzami, Kaşmeran'
    }
  },
  {
    id: 'initio-oud-for-greatness',
    name: 'Initio Oud for Greatness',
    brand: 'Initio Parfums Privés',
    category: 'uniseks',
    categoryLabel: 'Uniseks atir',
    basePrice: 3590000,
    oldPrice: 4200000,
    discount: 15,
    rating: 4.9,
    reviewsCount: 197,
    isBestseller: false,
    isNew: true,
    image: 'https://fimgs.net/mdimg/perfume/375x500.53641.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=700&q=80',
    description: 'Tabiiy ud, za’faron, muskat yong‘og‘i va lavandaning qudratli va hashamatli niş kompozitsiyasi.',
    notes: {
      top: 'Za’faron, Muskat yong‘og‘i, Lavanda',
      middle: 'Tabiiy Ud daraxti (Agarwood)',
      base: 'Patchuli, Mushk'
    }
  }
];

const VOLUMES = [
  { ml: 30, multiplier: 0.65 },
  { ml: 50, multiplier: 1.0 },
  { ml: 75, multiplier: 1.28 },
  { ml: 100, multiplier: 1.55 }
];

// State
let state = {
  category: 'all',
  brand: 'all',
  search: '',
  sort: 'featured',
  selectedVolumes: {},
  cart: JSON.parse(localStorage.getItem('lp_cart') || '[]'),
  wishlist: JSON.parse(localStorage.getItem('lp_wishlist') || '[]')
};

// Default volume 50 ml
PERFUMES.forEach(p => {
  state.selectedVolumes[p.id] = 50;
});

// Format price in UZS
function formatPrice(amount) {
  return Math.round(amount).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' so‘m';
}

function getPriceForVolume(product, ml) {
  const volObj = VOLUMES.find(v => v.ml === ml) || VOLUMES[1];
  const current = Math.round((product.basePrice * volObj.multiplier) / 10000) * 10000;
  const old = Math.round((product.oldPrice * volObj.multiplier) / 10000) * 10000;
  return { current, old };
}

function saveState() {
  localStorage.setItem('lp_cart', JSON.stringify(state.cart));
  localStorage.setItem('lp_wishlist', JSON.stringify(state.wishlist));
}

function showToast(message) {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// Render single product card
function createProductCardHTML(product) {
  const selectedMl = state.selectedVolumes[product.id] || 50;
  const { current, old } = getPriceForVolume(product, selectedMl);
  const isWished = state.wishlist.includes(product.id);

  return `
    <article class="product-card" data-product-id="${product.id}">
      <div class="card-media">
        <div class="card-badges">
          ${product.discount ? `<span class="badge-pill badge-discount">-${product.discount}%</span>` : ''}
          ${product.isNew ? `<span class="badge-pill badge-new">YANGI</span>` : ''}
          <span class="badge-pill badge-gender">${product.category}</span>
        </div>
        <button type="button" class="wishlist-card-btn ${isWished ? 'active' : ''}" data-action="toggle-wish" data-id="${product.id}" aria-label="Sevimlilarga qo‘shish">
          ${isWished ? '♥' : '♡'}
        </button>
        <img 
          src="${product.image}" 
          alt="${product.name} — ${product.brand}" 
          loading="lazy"
          onerror="if(!this.dataset.retried){this.dataset.retried='1';this.src='${product.fallbackImage}';}"
        />
      </div>
      <div class="card-body">
        <div class="card-brand-row">
          <span class="card-brand">${product.brand}</span>
          <span class="card-rating">★ ${product.rating.toFixed(1)} (${product.reviewsCount})</span>
        </div>
        <h3 class="card-title" data-action="open-details" data-id="${product.id}">${product.name}</h3>

        <div class="volume-selector" role="group" aria-label="Hajmni tanlang">
          ${VOLUMES.map(v => `
            <button type="button" class="vol-btn ${v.ml === selectedMl ? 'active' : ''}" data-action="select-vol" data-id="${product.id}" data-ml="${v.ml}">
              ${v.ml} ml
            </button>
          `).join('')}
        </div>

        <div class="card-price-box">
          <span class="current-price">${formatPrice(current)}</span>
          ${old > current ? `<span class="old-price">${formatPrice(old)}</span>` : ''}
        </div>

        <div class="card-actions">
          <button type="button" class="add-cart-btn" data-action="add-cart" data-id="${product.id}">
            Savatchaga qo‘shish
          </button>
          <button type="button" class="details-btn" data-action="open-details" data-id="${product.id}">
            Batafsil
          </button>
        </div>
      </div>
    </article>
  `;
}

// Render sections
function renderAllSections() {
  // 1. Bestsellers
  const bestsellers = PERFUMES.filter(p => p.isBestseller).slice(0, 8);
  document.getElementById('bestsellersGrid').innerHTML = bestsellers.map(createProductCardHTML).join('');

  // 2. Discounts
  const discounted = [...PERFUMES].sort((a, b) => b.discount - a.discount).slice(0, 4);
  document.getElementById('discountsGrid').innerHTML = discounted.map(createProductCardHTML).join('');

  // 3. New Arrivals
  const newArrivals = PERFUMES.filter(p => p.isNew).slice(0, 4);
  document.getElementById('newArrivalsGrid').innerHTML = newArrivals.map(createProductCardHTML).join('');

  // 4. Main Filtered Catalog
  renderCatalog();
}

function renderCatalog() {
  let list = [...PERFUMES];

  // Category filter
  if (state.category === 'discount') {
    list = list.filter(p => p.discount >= 16);
  } else if (state.category !== 'all') {
    list = list.filter(p => p.category === state.category);
  }

  // Brand filter
  if (state.brand !== 'all') {
    list = list.filter(p => p.brand === state.brand);
  }

  // Search filter
  if (state.search.trim() !== '') {
    const q = state.search.toLowerCase().trim();
    list = list.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q)
    );
  }

  // Sorting
  if (state.sort === 'price-asc') {
    list.sort((a, b) => getPriceForVolume(a, state.selectedVolumes[a.id] || 50).current - getPriceForVolume(b, state.selectedVolumes[b.id] || 50).current);
  } else if (state.sort === 'price-desc') {
    list.sort((a, b) => getPriceForVolume(b, state.selectedVolumes[b.id] || 50).current - getPriceForVolume(a, state.selectedVolumes[a.id] || 50).current);
  } else if (state.sort === 'rating-desc') {
    list.sort((a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount);
  } else if (state.sort === 'discount-desc') {
    list.sort((a, b) => b.discount - a.discount);
  }

  const grid = document.getElementById('catalogGrid');
  const countText = document.getElementById('catalogCountText');

  if (list.length === 0) {
    countText.textContent = 'So‘rovingiz bo‘yicha mahsulot topilmadi';
    grid.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <h3>Hech narsa topilmadi</h3>
        <p>Qidiruv so‘zini o‘zgartirib ko‘ring yoki filtrlarni tozalang.</p>
      </div>
    `;
    return;
  }

  countText.textContent = `Jami ${list.length} ta original atir ko‘rsatilmoqda`;
  grid.innerHTML = list.map(createProductCardHTML).join('');
}

// Populate brands dropdown & brand cards
function initBrands() {
  const brandMap = {};
  PERFUMES.forEach(p => {
    brandMap[p.brand] = (brandMap[p.brand] || 0) + 1;
  });

  const brands = Object.keys(brandMap).sort();
  const select = document.getElementById('brandFilterSelect');
  brands.forEach(brand => {
    const opt = document.createElement('option');
    opt.value = brand;
    opt.textContent = `${brand} (${brandMap[brand]})`;
    select.appendChild(opt);
  });

  const brandsGrid = document.getElementById('brandsGrid');
  brandsGrid.innerHTML = brands.map(brand => `
    <button type="button" class="brand-tile" data-brand-pick="${brand}">
      <strong>${brand}</strong>
      <span>${brandMap[brand]} ta atir</span>
    </button>
  `).join('');

  brandsGrid.addEventListener('click', e => {
    const tile = e.target.closest('[data-brand-pick]');
    if (!tile) return;
    state.brand = tile.dataset.brandPick;
    state.category = 'all';
    syncFilterUI();
    renderCatalog();
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
  });
}

function syncFilterUI() {
  document.querySelectorAll('.filter-tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.category === state.category);
  });
  document.getElementById('brandFilterSelect').value = state.brand;
  document.getElementById('catalogSearchInput').value = state.search;
  document.getElementById('globalSearchInput').value = state.search;
}

// Cart operations
function addToCart(productId, mlOverride = null) {
  const product = PERFUMES.find(p => p.id === productId);
  if (!product) return;
  const ml = mlOverride || state.selectedVolumes[productId] || 50;
  const existing = state.cart.find(item => item.id === productId && item.ml === ml);

  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id: productId, ml, qty: 1 });
  }

  saveState();
  updateCartUI();
  showToast(`✓ "${product.name}" (${ml} ml) savatchaga qo‘shildi`);
}

function updateCartQty(productId, ml, delta) {
  const idx = state.cart.findIndex(i => i.id === productId && i.ml === ml);
  if (idx === -1) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) {
    state.cart.splice(idx, 1);
  }
  saveState();
  updateCartUI();
}

function removeFromCart(productId, ml) {
  state.cart = state.cart.filter(i => !(i.id === productId && i.ml === ml));
  saveState();
  updateCartUI();
}

function updateCartUI() {
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById('cartCount').textContent = totalQty;
  document.getElementById('drawerCartCount').textContent = totalQty;

  const container = document.getElementById('cartItemsContainer');
  const footer = document.getElementById('cartFooter');

  if (state.cart.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <h4>Savatchangiz hozircha bo‘sh</h4>
        <p>Katalogdan o‘zingizga yoqqan original atirni tanlang.</p>
      </div>
    `;
    footer.style.display = 'none';
    return;
  }

  footer.style.display = 'block';
  let subtotal = 0;

  container.innerHTML = state.cart.map(item => {
    const product = PERFUMES.find(p => p.id === item.id);
    if (!product) return '';
    const { current } = getPriceForVolume(product, item.ml);
    const lineTotal = current * item.qty;
    subtotal += lineTotal;

    return `
      <div class="drawer-item">
        <img src="${product.image}" alt="${product.name}" onerror="this.src='${product.fallbackImage}'" />
        <div>
          <div class="drawer-item-title">${product.name}</div>
          <div class="drawer-item-meta">${product.brand} • Hajmi: <strong>${item.ml} ml</strong></div>
          <div class="drawer-item-price"><strong>${formatPrice(lineTotal)}</strong></div>
          <div class="drawer-item-controls">
            <div class="qty-box">
              <button type="button" data-cart-action="dec" data-id="${item.id}" data-ml="${item.ml}">−</button>
              <span>${item.qty}</span>
              <button type="button" data-cart-action="inc" data-id="${item.id}" data-ml="${item.ml}">+</button>
            </div>
            <button type="button" class="remove-item-btn" data-cart-action="del" data-id="${item.id}" data-ml="${item.ml}">O‘chirish</button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  const shipping = subtotal >= 1000000 ? 0 : 50000;
  document.getElementById('cartShippingText').textContent = shipping === 0 ? 'Bepul (1 mln so‘mdan yuqori)' : formatPrice(shipping);
  document.getElementById('cartTotalPrice').textContent = formatPrice(subtotal + shipping);
}

// Wishlist operations
function toggleWishlist(productId) {
  const product = PERFUMES.find(p => p.id === productId);
  if (!product) return;
  const exists = state.wishlist.includes(productId);
  if (exists) {
    state.wishlist = state.wishlist.filter(id => id !== productId);
    showToast(`"${product.name}" sevimlilardan olib tashlandi`);
  } else {
    state.wishlist.push(productId);
    showToast(`♥ "${product.name}" sevimlilarga saqlandi`);
  }
  saveState();
  updateWishlistUI();
  renderAllSections();
}

function updateWishlistUI() {
  document.getElementById('wishlistCount').textContent = state.wishlist.length;
  document.getElementById('drawerWishlistCount').textContent = state.wishlist.length;

  const container = document.getElementById('wishlistItemsContainer');
  if (state.wishlist.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <h4>Sevimlilar ro‘yxati bo‘sh</h4>
        <p>Yoqqan atirlaringizdagi yurakcha tugmasini bosing.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = state.wishlist.map(id => {
    const p = PERFUMES.find(item => item.id === id);
    if (!p) return '';
    const { current } = getPriceForVolume(p, 50);
    return `
      <div class="drawer-item">
        <img src="${p.image}" alt="${p.name}" onerror="this.src='${p.fallbackImage}'" />
        <div>
          <div class="drawer-item-title">${p.name}</div>
          <div class="drawer-item-meta">${p.brand} • 50 ml</div>
          <div><strong>${formatPrice(current)}</strong></div>
          <div class="drawer-item-controls">
            <button type="button" class="add-cart-btn" style="padding:0.4rem 0.75rem;font-size:0.78rem;" data-wish-to-cart="${p.id}">Savatchaga</button>
            <button type="button" class="remove-item-btn" data-wish-remove="${p.id}">O‘chirish</button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// Product Details Modal
function openProductModal(productId) {
  const product = PERFUMES.find(p => p.id === productId);
  if (!product) return;
  const ml = state.selectedVolumes[product.id] || 50;
  const { current, old } = getPriceForVolume(product, ml);

  const modalContent = document.getElementById('productModalContent');
  modalContent.innerHTML = `
    <div class="modal-product-grid">
      <div class="modal-product-img">
        <img src="${product.image}" alt="${product.name}" onerror="this.src='${product.fallbackImage}'" />
      </div>
      <div>
        <span class="section-kicker">${product.brand} • ${product.categoryLabel}</span>
        <h2 id="modalProductTitle" style="font-size:2.1rem;margin-bottom:0.4rem;">${product.name}</h2>
        <div style="color:#D97706;font-weight:600;margin-bottom:0.9rem;">★ ${product.rating.toFixed(1)} (${product.reviewsCount} ta mijoz bahosi)</div>
        <p style="color:#555;font-size:0.95rem;">${product.description}</p>

        <div class="notes-list">
          <div><strong>Yuqori notalar:</strong> ${product.notes.top}</div>
          <div><strong>O‘rta (yurak) notalar:</strong> ${product.notes.middle}</div>
          <div><strong>Baza (shleyf) notalar:</strong> ${product.notes.base}</div>
        </div>

        <div style="margin-bottom:0.5rem;font-size:0.85rem;font-weight:600;">Flakon hajmini tanlang:</div>
        <div class="volume-selector" id="modalVolumeSelector">
          ${VOLUMES.map(v => `
            <button type="button" class="vol-btn ${v.ml === ml ? 'active' : ''}" data-modal-vol="${v.ml}" data-id="${product.id}">
              ${v.ml} ml
            </button>
          `).join('')}
        </div>

        <div style="margin:1rem 0 1.25rem;">
          <span id="modalCurrentPrice" style="font-size:1.55rem;font-weight:700;">${formatPrice(current)}</span>
          <span id="modalOldPrice" class="old-price" style="margin-left:0.6rem;">${formatPrice(old)}</span>
        </div>

        <div style="display:flex;gap:0.75rem;">
          <button type="button" class="btn btn-gold" style="flex:1;" id="modalAddCartBtn" data-id="${product.id}">Savatchaga qo‘shish</button>
          <button type="button" class="details-btn" id="modalWishBtn" data-id="${product.id}">
            ${state.wishlist.includes(product.id) ? '♥ Sevimlilarda' : '♡ Sevimlilarga'}
          </button>
        </div>
      </div>
    </div>
  `;

  document.getElementById('productModalBackdrop').classList.add('open');
}

// Drawers & Modals helpers
function closeAllOverlays() {
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('wishlistDrawer').classList.remove('open');
  document.getElementById('drawerBackdrop').classList.remove('open');
  document.getElementById('productModalBackdrop').classList.remove('open');
  document.getElementById('checkoutModalBackdrop').classList.remove('open');
}

// Hero Slider
function initSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.dot');
  let current = 0;

  function goToSlide(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('active', i === current));
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  document.getElementById('prevSlideBtn').addEventListener('click', () => goToSlide(current - 1));
  document.getElementById('nextSlideBtn').addEventListener('click', () => goToSlide(current + 1));
  dots.forEach(dot => {
    dot.addEventListener('click', () => goToSlide(Number(dot.dataset.slide)));
  });

  setInterval(() => goToSlide(current + 1), 6500);
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
  initBrands();
  renderAllSections();
  updateCartUI();
  updateWishlistUI();
  initSlider();

  // Delegated clicks on product cards
  document.body.addEventListener('click', e => {
    const volBtn = e.target.closest('[data-action="select-vol"]');
    if (volBtn) {
      const { id, ml } = volBtn.dataset;
      state.selectedVolumes[id] = Number(ml);
      renderAllSections();
      return;
    }

    const addBtn = e.target.closest('[data-action="add-cart"]');
    if (addBtn) {
      addToCart(addBtn.dataset.id);
      return;
    }

    const wishBtn = e.target.closest('[data-action="toggle-wish"]');
    if (wishBtn) {
      toggleWishlist(wishBtn.dataset.id);
      return;
    }

    const detailBtn = e.target.closest('[data-action="open-details"]');
    if (detailBtn) {
      openProductModal(detailBtn.dataset.id);
      return;
    }

    // Modal volume switch
    const modalVolBtn = e.target.closest('[data-modal-vol]');
    if (modalVolBtn) {
      const id = modalVolBtn.dataset.id;
      const ml = Number(modalVolBtn.dataset.modalVol);
      state.selectedVolumes[id] = ml;
      openProductModal(id);
      renderAllSections();
      return;
    }

    if (e.target.id === 'modalAddCartBtn') {
      addToCart(e.target.dataset.id);
      return;
    }

    if (e.target.id === 'modalWishBtn') {
      toggleWishlist(e.target.dataset.id);
      openProductModal(e.target.dataset.id);
      return;
    }

    // Cart drawer actions
    const cartActionBtn = e.target.closest('[data-cart-action]');
    if (cartActionBtn) {
      const { cartAction, id } = cartActionBtn.dataset;
      const ml = Number(cartActionBtn.dataset.ml);
      if (cartAction === 'inc') updateCartQty(id, ml, 1);
      if (cartAction === 'dec') updateCartQty(id, ml, -1);
      if (cartAction === 'del') removeFromCart(id, ml);
      return;
    }

    // Wishlist drawer actions
    const wishToCart = e.target.closest('[data-wish-to-cart]');
    if (wishToCart) {
      addToCart(wishToCart.dataset.wishToCart, 50);
      return;
    }
    const wishRemove = e.target.closest('[data-wish-remove]');
    if (wishRemove) {
      toggleWishlist(wishRemove.dataset.wishRemove);
      return;
    }

    // Navigation & Category shortcuts
    const navFilter = e.target.closest('[data-nav-filter]');
    if (navFilter) {
      state.category = navFilter.dataset.navFilter;
      state.brand = 'all';
      syncFilterUI();
      renderCatalog();
      document.getElementById('mainNav').classList.remove('open');
    }
  });

  // Filter tabs
  document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      state.category = tab.dataset.category;
      syncFilterUI();
      renderCatalog();
    });
  });

  // Discount promo button
  document.getElementById('filterDiscountBtn').addEventListener('click', () => {
    state.category = 'discount';
    state.brand = 'all';
    syncFilterUI();
    renderCatalog();
  });

  // Brand select & sort select
  document.getElementById('brandFilterSelect').addEventListener('change', e => {
    state.brand = e.target.value;
    renderCatalog();
  });

  document.getElementById('sortSelect').addEventListener('change', e => {
    state.sort = e.target.value;
    renderCatalog();
  });

  // Search inputs
  const globalSearch = document.getElementById('globalSearchInput');
  const catalogSearch = document.getElementById('catalogSearchInput');

  function handleSearchInput(val) {
    state.search = val;
    globalSearch.value = val;
    catalogSearch.value = val;
    renderCatalog();
  }

  globalSearch.addEventListener('input', e => handleSearchInput(e.target.value));
  globalSearch.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    }
  });
  catalogSearch.addEventListener('input', e => handleSearchInput(e.target.value));

  document.getElementById('clearSearchBtn').addEventListener('click', () => handleSearchInput(''));

  document.querySelectorAll('.quick-tag').forEach(tag => {
    tag.addEventListener('click', () => {
      handleSearchInput(tag.dataset.search);
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    });
  });

  document.getElementById('resetFiltersBtn').addEventListener('click', () => {
    state.category = 'all';
    state.brand = 'all';
    state.search = '';
    state.sort = 'featured';
    document.getElementById('sortSelect').value = 'featured';
    syncFilterUI();
    renderCatalog();
  });

  // Search Drawer Toggle
  document.getElementById('searchToggleBtn').addEventListener('click', () => {
    const drawer = document.getElementById('searchDrawer');
    drawer.classList.toggle('open');
    if (drawer.classList.contains('open')) globalSearch.focus();
  });

  // Mobile Menu Toggle
  document.getElementById('mobileMenuBtn').addEventListener('click', () => {
    document.getElementById('mainNav').classList.toggle('open');
  });

  // Cart & Wishlist Drawers
  document.getElementById('cartOpenBtn').addEventListener('click', () => {
    document.getElementById('cartDrawer').classList.add('open');
    document.getElementById('drawerBackdrop').classList.add('open');
  });

  document.getElementById('wishlistOpenBtn').addEventListener('click', () => {
    document.getElementById('wishlistDrawer').classList.add('open');
    document.getElementById('drawerBackdrop').classList.add('open');
  });

  document.getElementById('closeCartBtn').addEventListener('click', closeAllOverlays);
  document.getElementById('closeWishlistBtn').addEventListener('click', closeAllOverlays);
  document.getElementById('drawerBackdrop').addEventListener('click', closeAllOverlays);
  document.getElementById('closeProductModalBtn').addEventListener('click', closeAllOverlays);
  document.getElementById('closeCheckoutModalBtn').addEventListener('click', closeAllOverlays);

  // Checkout Modal Open
  document.getElementById('openCheckoutBtn').addEventListener('click', () => {
    if (state.cart.length === 0) return;
    closeAllOverlays();

    let total = 0;
    const lines = state.cart.map(item => {
      const p = PERFUMES.find(x => x.id === item.id);
      const { current } = getPriceForVolume(p, item.ml);
      total += current * item.qty;
      return `<div>• ${p.name} (${item.ml} ml) × ${item.qty} = <strong>${formatPrice(current * item.qty)}</strong></div>`;
    }).join('');

    const shipping = total >= 1000000 ? 0 : 50000;
    document.getElementById('checkoutOrderSummary').innerHTML = `
      ${lines}
      <div style="margin-top:0.5rem;padding-top:0.5rem;border-top:1px solid #ddd;">
        Yetkazib berish: <strong>${shipping === 0 ? 'Bepul' : formatPrice(shipping)}</strong><br/>
        Jami to‘lov: <strong style="font-size:1.05rem;">${formatPrice(total + shipping)}</strong>
      </div>
    `;
    document.getElementById('checkoutModalBackdrop').classList.add('open');
  });

  // Checkout Form Submit
  document.getElementById('checkoutForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('customerName').value.trim();
    const phone = document.getElementById('customerPhone').value.trim();
    const address = document.getElementById('customerAddress').value.trim();
    if (!name || !phone || !address) return;

    const orderNum = 'LP-' + Math.floor(100000 + Math.random() * 900000);
    state.cart = [];
    saveState();
    updateCartUI();
    closeAllOverlays();
    e.target.reset();
    showToast(`🎉 Rahmat, ${name}! Buyurtmangiz (${orderNum}) qabul qilindi.`);
  });

  // Contact Form Submit
  document.getElementById('contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('contactName').value.trim();
    e.target.reset();
    showToast(`✓ Hurmatli ${name}, murojaatingiz qabul qilindi! Tez orada bog‘lanamiz.`);
  });

  // FAQ Accordion
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      item.classList.toggle('active');
    });
  });
});
```[cite: 2]

Uchala faylni bitta papkaga (`index.html`, `style.css`, `script.js`) joylashtirib, `index.html` faylini brauzerda ochsangiz, sayt to‘liq interaktiv holatda ishlaydi[cite: 1, 2, 3, 4].