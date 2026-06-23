import { Service, PriceTier, Review, Advantage } from "./types";

export const SERVICES: Service[] = [
  {
    id: "sved-sport",
    title: "Svéd- és Sportmasszázs",
    description: "Klasszikus feszültségoldó svédmasszázs a fáradt izmok relaxációjáért, vagy mélyreható sportmasszázs az aktív mozgás utáni regeneráció gyorsítására és az izomcsomók oldására.",
    benefits: [
      "Serkenti a vér- és nyirokkeringést",
      "Enyhíti az ülőmunka okozta hát- és nyakfájdalmakat",
      "Gyorsítja a regenerációt és növeli a mozgástartományt",
      "Oldja a felgyülemlett fizikai és mentális stresszt"
    ],
    imageUrl: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "talpmasszazs",
    title: "Reflexzónás Talpmasszázs",
    description: "A talp reflexzónáinak célzott masszírozása és stimulációja, amely pozitív hatással van a belső szervek működésére, serkenti a mikrokeringést és mély relaxációs állapotot idéz elő.",
    benefits: [
      "Aktiválja a szervezet öngyógyító folyamatait",
      "Csökkenti a stresszt és javítja az alvásminőséget",
      "Segít a méreganyagok hatékony kivezetésében",
      "Felfrissíti a nehéz, fáradt lábakat"
    ],
    imageUrl: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "lomilomi",
    title: "Tradicionális Hawaii Lomilomi",
    description: "Egy különleges, áramló, simító alkaros mozdulatokkal végzett masszázs, amely segít feloldani az energetikai és fizikai blokkokat. Olyan érzés, mint a lágy tengeri hullámok áramlása.",
    benefits: [
      "Mély, meditatív relaxációt és megnyugvást nyújt",
      "Finom, mégis határozott nyújtásokkal lazítja az izmokat",
      "Harmonizálja a test, lélek és szellem egységét",
      "Felszabadító és harmonizáló energetikai hatás"
    ],
    imageUrl: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "kopolyozas",
    title: "Köpölyözés (Csúsztató és Száraz)",
    description: "Vákuumos masszázskezelés, amely során üveg vagy szilikon harangok segítségével helyi vérbőséget idézünk elő. Csúsztatós vagy száraz technikával kiváló a kötőszöveti letapadások oldására.",
    benefits: [
      "Intenzíven fokozza a lokális vér- és nyirokkeringést",
      "Rendkívül hatékony a krónikus izomfeszültség ellen",
      "Segíti a salakanyagok és a tejsav gyors kiürülését",
      "Fellazítja a mély kötőszöveti (fascia) letapadásokat"
    ],
    imageUrl: "https://images.unsplash.com/photo-1519823551278-64ac92834907?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "kinesiotope",
    title: "Kinezio Tape és Ízületi Stabilizálás",
    description: "Rugalmas pamutszalagok szakszerű rögzítése, amely gyógyszermentes, gyors segítséget nyújt húzódások, rándulások, gyulladások, valamint ízületi és izomfájdalmak kezelésére.",
    benefits: [
      "Azonnali mechanikus tehermentesítést biztosít",
      "Csökkenti a duzzanatot és javítja a nyirokkeringést",
      "Stabilizálja az ízületeket a mozgásszabadság korlátozása nélkül",
      "Nem tartalmaz kémiai hatóanyagot, teljesen bőrbarát"
    ],
    imageUrl: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "triggerpoint-mrt",
    title: "Triggerpont Terápia & MRT",
    description: "A fájdalmas izomcsomók (trigger pontok) célzott nyomása és manuális izomlazító kezelése (MRT - Manual Relaxation Therapy). Megszünteti a kisugárzó fájdalomforrásokat.",
    benefits: [
      "Célzottan szünteti meg az izomcsomókat",
      "Gyorsítja a beszűkült, merev izmok regenerációját",
      "Azonnali enyhülés a kisugárzó fájdalompontokon",
      "Visszaállítja a helyes izomtónust és mozgásmintát"
    ],
    imageUrl: "https://images.unsplash.com/photo-1519823551278-64ac92834907?q=80&w=600&auto=format&fit=crop"
  }
];

export const PRICE_TIERS: PriceTier[] = [
  { duration: "30 perc", price: "6.500,-" },
  { duration: "45 perc", price: "8.000,-" },
  { duration: "60 perc", price: "10.500,-" },
  { duration: "90 perc", price: "17.000,-" }
];

export const ADVANTAGES: Advantage[] = [
  {
    id: "exp",
    title: "14 év szakmai tapasztalat",
    description: "A mély anatómiai tudás és a hosszú évek alatt szerzett rutin garantálja a szakszerű és azonnali megkönnyebbülést panaszaira.",
    iconName: "Award"
  },
  {
    id: "tailored",
    title: "Személyre szabott kezelések",
    description: "Nincs két egyforma masszázs, ahogy két egyforma probléma sincs. Minden alkalmat az Ön aktuális fizikai és mentális állapotához igazítunk.",
    iconName: "Sparkles"
  },
  {
    id: "complex",
    title: "Színes kezelési spektrum",
    description: "A relaxálástól a mozgásszervi rehabilitációig (köpölyözés, kinezio tape, triggerpont terápia, MRT) minden eszközzel rendelkezünk a gyógyulásért.",
    iconName: "Layers"
  },
  {
    id: "environment",
    title: "Nyugodt, prémium környezet",
    description: "A fonyódi szalon meleg, stílusos belső tere és tengerparti hangulatú békés miliője kiváló alap a teljes testi és lelki kikapcsolódáshoz.",
    iconName: "Compass"
  }
];

export const TARGET_AUDIENCE_REASONS = [
  "Sokat ül vagy áll a mindennapokban",
  "Monoton, megterhelő fizikai munkát végez",
  "Aktívan sportol és gyorsabb regenerációra vágyik",
  "Mozgásszegény életet él és berozsdásodtak az ízületei",
  "Stresszes hétköznapokat él át, feszültek a vállai",
  "Rossz a közérzete, fáradtnak és kimerültnek érzi magát",
  "Gyengült az állóképessége, energiára van szüksége",
  "Ízületi és izomfájdalmak gyötrik",
  "Mentális keringést serkentene, lelki feltöltődésre vágyik",
  "Alvászavarral, nehéz elalvással küzd"
];

export const REVIEWS: Review[] = [
  {
    id: "rev1",
    authorName: "Kincskereső Balatoni",
    authorSubtitle: "Balatoni Kincskereső",
    isLocalGuide: true,
    reviewCount: 8,
    photoCount: 30,
    rating: 5,
    date: "egy éve",
    text: "Neked is jól esne egy masszázs? 😊 Relax masszázs és kinezio tape terápia szalonba látogattam el Fonyódon. Nagyon stílusosan van berendezve az üzlet, akár egy tengerpartra is képzelhetnénk magunkat 🏖️\n\nAlig vártam ezt a napot, hisz a masszázs mellett kaptam egy köpölyöző kezelést is, amit kimondottan szeretek. 😃 Tudtátok, hogy van csúsztató és szárazköpölyözés is? Én ezt most hallottam először. 🙂\n\nEmlítettem Kati Horváth-nak, hogy a karomban állandó fájdalmaim vannak a teniszkönyök kialakulása miatt, amit a jelenlegi munkám váltott ki. Javaslatára kipróbáltuk a masszázspisztolyos kezelést.\n\nA masszázs zárásaként egy különleges, energetikai befejező mozdulattal segíti a test és a lélek ellazulását. 😇 (+A végén még egy vádli és talpmasszázst is sikerült kikönyörögnöm 😅)\n\nBátran ajánlom bármelyik kezelést, és Katit is. Remek szakember, kezei erősek és egy nagyon nyitott személyiség. ❤️",
    photos: [
      "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?q=80&w=200",
      "https://images.unsplash.com/photo-1519823551278-64ac92834907?q=80&w=200"
    ]
  },
  {
    id: "rev2",
    authorName: "Gábor Pap",
    reviewCount: 4,
    rating: 5,
    date: "egy éve",
    text: "Bátran merem ajánlani mindazoknak, akik fel akarnak frissülni. A szalonnak kifinomult stílusa van és kellemes hangulatot áraszt magából. A Hölgy is nagyon kedves, valamint jó társaság és kellő tapasztalattal, illetve színes kínálattal rendelkezik.\n\nElső alkalommal jártam Nála. Menni fogok még!!! Ezúton is nagyon köszönöm még egyszer!",
    reply: {
      author: "Horváth Katalin",
      text: "Köszönöm szépen a kedves szavakat! 😊 Várlak szeretettel legközelebb is!",
      date: "egy éve"
    }
  },
  {
    id: "rev3",
    authorName: "Dávid Balogh",
    reviewCount: 1,
    rating: 5,
    date: "2 éve",
    text: "Annyira jól esett, hogy közben azon agyaltam, mikor jöjjek legközelebb..! 😁🤩😊 Mindenkinek csak ajánlani tudom aki nyugodt környezetre, kellemes hangulatra és kényeztető, varázslatos kezekre vágyik egy kedves és nagyon ügyes masszőrnőtől a balatoni parttól nem messze! 😊🔝 10/10🥳",
    reply: {
      author: "Horváth Katalin",
      text: "Köszönöm szépen a kedves szavakat! ☺️ Nagyon örülök, hogy meg vagy elégedve! Szeretettel várlak máskor is!",
      date: "2 éve"
    }
  },
  {
    id: "rev4",
    authorName: "Réka Nagy",
    isLocalGuide: true,
    reviewCount: 60,
    photoCount: 27,
    rating: 5,
    date: "3 éve",
    text: "Katalin egy álom. Szuper kezei vannak. Ferde nyakkal születtem, így az évek előrehaladtával egyre több gondom van az izomzatommal. Elsőre is tudta, hogy pontosan hova és hogy nyúljon. Tényleg fantasztikus! Csak ajánlani tudom!",
    reply: {
      author: "Horváth Katalin",
      text: "Nagyon szépen köszönöm a kedves szavakat! Örülök, hogy a masszőröd lehetek!",
      date: "3 éve"
    }
  },
  {
    id: "rev5",
    authorName: "Richárd Hütter",
    isLocalGuide: true,
    reviewCount: 3,
    photoCount: 8,
    rating: 5,
    date: "2 éve",
    text: "Nekem a váll idegbecsípődésemet szinte egy kezelés alkalmával helyre tette. Szakszerű, hozzáértő és kedves! Ajánlom mindenkinek!",
    reply: {
      author: "Horváth Katalin",
      text: "Köszönöm a pozitív visszajelzést! Örülök, ha tudok segíteni! ☺️",
      date: "2 éve"
    }
  },
  {
    id: "rev6",
    authorName: "Zoltán Papp",
    isLocalGuide: true,
    reviewCount: 48,
    photoCount: 42,
    rating: 5,
    date: "2 éve",
    text: "Kedves, szimpatikus fogadtatás és kellemes légkör várt, ami egy pihentető masszázzsal ötvözve remek kikapcsolódást nyújtott! Megtaláltam!",
    reply: {
      author: "Horváth Katalin",
      text: "Köszönöm szépen a pozitív visszajelzést! Szeretettel várlak máskor is! ☺️",
      date: "22 óra vagy 2 éve"
    }
  },
  {
    id: "rev7",
    authorName: "Geza Moran",
    isLocalGuide: true,
    reviewCount: 370,
    photoCount: 430,
    rating: 5,
    date: "3 éve",
    text: "Amikor meleg van bent azt mindig nagyra értékelem, különösen mostanság, de nagyon ügyes, erős kezek alá kerültem."
  }
];

export const CONTACT_INFO = {
  phoneNumber: "06 70 573 3231",
  phoneDial: "+36705733231",
  email: "fonyodrelax@gmail.com",
  address: "Fonyód, Béke utca 8058/4 hrsz, 8640",
  googleMapsUrl: "https://maps.google.com/?q=Fonyód+Béke+utca+8058/4+hrsz",
  openingHours: [
    { day: "Hétfő", hours: "9:00 – 19:00" },
    { day: "Kedd", hours: "9:00 – 19:00" },
    { day: "Szerda", hours: "9:00 – 19:00" },
    { day: "Csütörtök", hours: "9:00 – 19:00" },
    { day: "Péntek", hours: "9:00 – 19:00" },
    { day: "Szombat", hours: "9:00 – 12:00" },
    { day: "Vasárnap", hours: "Zárva" }
  ]
};
