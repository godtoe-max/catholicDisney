// Catholic Parishes, Shrines & Diverse Liturgical Traditions near Walt Disney World (Orlando, FL) & Disneyland
export const parishesData = [
  {
    id: "mary-queen-universe",
    name: "Basilica of the National Shrine of Mary, Queen of the Universe",
    diocese: "Diocese of Orlando",
    rite: "Roman Rite (Novus Ordo)",
    traditionCategory: "roman",
    tagline: "The World's Premier Theme Park Tourist Basilica",
    address: "8300 Vineland Ave, Orlando, FL 32821",
    distance: "5-10 minutes from Disney Springs & WDW Resorts (approx. 4 miles)",
    phone: "(407) 239-6600",
    website: "https://maryqueenoftheuniverse.org/mass-times/",
    isFlagship: true,
    description: "Built specifically to provide a spiritual oasis for millions of Catholic visitors traveling to Walt Disney World. This magnificent Romanesque-style Basilica seats over 2,000 pilgrims and features a 10-foot bronze statue of Mary Queen of the Universe, an outdoor Rosary Garden, the Mother of God Sacred Art Museum, and the Blessed Sacrament Chapel.",
    liturgyNotes: "Solemn, reverent Roman Rite liturgies featuring professional choir, magnificent pipe organ, and beautiful sacred artwork.",
    features: [
      "Dedicated Confessional Chapel with daily confession",
      "Perpetual Eucharistic Adoration Chapel",
      "Outdoor 10-station Rosary Garden with fountains",
      "Museum of Christian & Sacred Art (papal artifacts, relics)",
      "Largest Catholic Gift Shop & Bookstore in Central Florida",
      "Free ample car and motorcoach parking"
    ],
    massSchedule: {
      sunday: ["8:00 AM", "10:00 AM", "12:00 PM (Noon)", "2:00 PM (Polish)", "4:00 PM (Portuguese)"],
      saturdayVigil: ["4:00 PM (Spanish)", "6:00 PM"],
      weekday: ["9:00 AM and 12:00 PM (Monday–Friday)", "12:00 PM (Saturday)"],
      holyDays: ["Check shrine bulletin for solemnities"]
    },
    confessions: "Sunday: 9:00 AM–noon; Saturday: 10:00 AM–4:00 PM; check the Basilica for weekday hours",
    languages: ["English", "Spanish", "Polish", "Portuguese"],
    uberTip: "Ask driver for the front bell tower fountain entrance. Quick $8-$12 rideshare from Disney Springs hotels.",
    lat: 28.3888,
    lng: -81.4937
  },
  {
    id: "incarnation-ordinariate",
    name: "Incarnation Catholic Church",
    diocese: "Personal Ordinariate of the Chair of Saint Peter",
    rite: "Anglican Use / Divine Worship",
    traditionCategory: "ordinariate",
    tagline: "English Catholic Patrimony & Sacred Choral Liturgy",
    address: "1515 Edgewater Dr, Orlando, FL 32804",
    distance: "20-25 minutes north of Disney World (College Park district)",
    phone: "(407) 420-9993",
    website: "https://www.incarnationcc.org",
    isFlagship: false,
    description: "Established under Pope Benedict XVI's apostolic constitution Anglicanorum Coetibus, Incarnation is part of the Personal Ordinariate of the Chair of Saint Peter. It offers the full communion of the Catholic Church enriched by the timeless beauty of the English Catholic choral and liturgical patrimony (Divine Worship: The Missal).",
    liturgyNotes: "Offered *ad orientem* with sacred choral polyphony, traditional hymns, reverent King's English prayers, and communion received kneeling at the altar rail on the tongue.",
    features: [
      "Traditional English Catholic Patrimony",
      "Beautiful sacred choral music & Evensong",
      "Warm, hospitable coffee hour following Sunday Mass"
    ],
    massSchedule: {
      sunday: ["8:45 AM (Low Mass)", "10:15 AM (Solemn Sung Mass with Choir)", "5:00 PM (Evensong on select Sundays)"],
      saturdayVigil: ["4:30 PM"],
      weekday: ["12:00 PM (Wednesday & Friday)"],
      holyDays: ["7:00 PM (Solemn Mass)"]
    },
    confessions: "Sunday: 8:00 AM - 8:30 AM & 9:30 AM - 10:00 AM; Wednesday: 11:30 AM - 11:55 AM",
    languages: ["English (Sacral English)"],
    uberTip: "Located in charming College Park; combine with brunch along Edgewater Drive.",
    lat: 28.5684,
    lng: -81.3897
  },
  {
    id: "st-nicholas-byzantine",
    name: "St. Nicholas of Myra Byzantine Catholic Church",
    diocese: "Eparchy of Passaic (Ruthenian Byzantine Rite)",
    rite: "Byzantine Rite (Eastern Catholic)",
    traditionCategory: "byzantine",
    tagline: "Ancient Eastern Liturgy Moments from Disney & Universal",
    address: "5135 Sand Lake Rd, Orlando, FL 32819",
    distance: "12-15 minutes from Disney World & Universal Studios",
    phone: "(407) 351-0133",
    website: "https://orlandobyzantine.com",
    isFlagship: false,
    description: "In full communion with Rome and the Pope, St. Nicholas celebrates the ancient Eastern Byzantine Liturgy of St. John Chrysostom. The church features an ornate gilded iconostasis (icon screen), traditional chanting, abundant incense, and profound mystical reverence.",
    liturgyNotes: "Sunday Divine Liturgy fulfills the Sunday obligation. Separately scheduled Vespers does not include the Eucharist and is not a vigil Mass.",
    features: [
      "Stunning hand-painted Eastern Iconography and Iconostasis",
      "Traditional 4-part a cappella Byzantine choral chanting",
      "Close proximity to Sand Lake Road Restaurant Row"
    ],
    massSchedule: {
      sunday: ["10:30 AM (Divine Liturgy of St. John Chrysostom)"],
      saturdayVigil: [],
      weekday: ["See the parish calendar for weekday services."],
      holyDays: ["See the parish calendar for feast-day services."]
    },
    confessions: "Arrive at least 30 minutes before Sunday Divine Liturgy and tell the greeter.",
    languages: ["English", "Old Church Slavonic (select hymns)"],
    uberTip: "Direct route north via I-4 or Turkey Lake Road.",
    lat: 28.4502,
    lng: -81.4721
  },
  {
    id: "all-souls-historic-tlm",
    name: "All Souls Catholic Church (Historic Chapel TLM)",
    diocese: "Diocese of Orlando",
    rite: "Traditional Latin Mass (1962 Missal / TLM)",
    traditionCategory: "tlm",
    tagline: "Diocesan-Approved Traditional Latin Mass Community",
    address: "800 S Oak Ave, Sanford, FL 32771 (Historic Chapel)",
    distance: "35-45 minutes north of Disney World (Seminole County)",
    phone: "(407) 322-3795",
    website: "https://asccsanford.org",
    isFlagship: false,
    description: "The official Diocesan-approved home for the Traditional Latin Mass in the Diocese of Orlando, celebrated in the historic 1937 Romanesque All Souls Chapel in downtown Sanford. Features the 1962 Roman Missal with reverent liturgical music and Gregorian chant.",
    liturgyNotes: "Celebrated in Latin according to the 1962 Missale Romanum with diocesan permission. 1st & 3rd Sundays: Low Mass; 2nd & 4th Sundays: High Mass (Missa Cantata); 5th Sundays: Alternating.",
    features: [
      "Diocesan-approved Traditional Latin Mass under bishop's permission",
      "Historic 1937 Romanesque Chapel with traditional altar and communion rail",
      "Gregorian chant & sacred polyphony for High Masses",
      "Active traditional young family community"
    ],
    massSchedule: {
      sunday: ["2:00 PM (Traditional Latin Mass / 1962 Missal)", "8:00 AM (Novus Ordo - Main Church)", "10:00 AM (Novus Ordo - Main Church)", "12:00 PM (Spanish - Main Church)"],
      saturdayVigil: ["5:00 PM (Main Church, 3280 W. 1st St.)"],
      weekday: ["8:30 AM (Mon–Sat at the Historic Chapel)"],
      holyDays: ["Check parish bulletin for Latin Mass solemnity times"]
    },
    confessions: "Friday and Saturday: 9:00–10:00 AM at the Historic Chapel; check the parish schedule for other times.",
    languages: ["Latin (1962 Missal)", "English readings & homily"],
    uberTip: "Take I-4 East / Express lanes north toward Sanford; visit historic downtown Sanford along Lake Monroe afterwards.",
    lat: 28.8056,
    lng: -81.2678
  },
  {
    id: "st-jude-maronite",
    name: "St. Jude Maronite Catholic Church",
    diocese: "Eparchy of Saint Maron of Brooklyn (Maronite Rite)",
    rite: "Maronite Rite (Syriac-Antiochene)",
    traditionCategory: "byzantine",
    tagline: "Consecration in the Ancient Aramaic Language of Christ",
    address: "5555 Dr Phillips Blvd, Orlando, FL 32819",
    distance: "12 minutes from Disney World (Dr. Phillips district)",
    phone: "(407) 363-7405",
    website: "https://www.stjudemaronitecatholicchurch.com",
    isFlagship: false,
    description: "The Maronite Church is an Eastern Catholic Church of Syriac-Antiochene tradition that has never broken communion with the Holy See of Rome. During the Holy Qurbono (Mass), the Words of Consecration are chanted in Aramaic—the very language spoken by Jesus Christ and the Apostles.",
    liturgyNotes: "Holy Qurbono chanted in English, Arabic, and Syriac/Aramaic. Beautiful Syriac hymns, incensation, and traditional sign of peace. Fulfills Sunday Catholic Mass obligation.",
    features: [
      "Words of Consecration chanted in the original Aramaic of Jesus",
      "Rich Syriac liturgical heritage and St. Charbel devotions",
      "Warm Mediterranean parish hospitality"
    ],
    massSchedule: {
      sunday: ["10:30 AM (Solemn Divine Liturgy / Holy Qurbono)"],
      saturdayVigil: ["5:00 PM"],
      weekday: ["9:00 AM (Tuesday – Friday)"],
      holyDays: ["7:00 PM"]
    },
    confessions: "Sunday: 9:45 AM - 10:15 AM or upon request",
    languages: ["English", "Aramaic / Syriac (Consecration)", "Arabic"],
    uberTip: "Very close to Universal and north WDW resorts via Apopka Vineland Rd.",
    lat: 28.4721,
    lng: -81.4932
  },
  {
    id: "corpus-christi-celebration",
    name: "Corpus Christi Catholic Church",
    diocese: "Diocese of Orlando",
    rite: "Roman Rite (Novus Ordo)",
    traditionCategory: "roman",
    tagline: "Located in the historic Disney-founded town of Celebration",
    address: "1050 Celebration Ave, Celebration, FL 34747",
    distance: "8-12 minutes from Animal Kingdom & Hollywood Studios (approx. 6 miles)",
    phone: "(321) 939-1491",
    website: "https://www.corpuschristi.church/mass-schedule",
    isFlagship: false,
    description: "Nestled in the picturesque town of Celebration (originally master-planned by the Walt Disney Company), Corpus Christi is an active parish with reverent liturgies, beautiful traditional architecture, and a strong family community.",
    liturgyNotes: "Reverent Novus Ordo liturgies in English and Spanish with rich contemporary and traditional sacred music.",
    features: [
      "Close proximity to Celebration town center & lakeside dining",
      "Reverent music & active youth ministry",
      "Children's liturgy at designated morning Masses"
    ],
    massSchedule: {
      sunday: ["8:30 AM", "10:30 AM", "12:15 PM", "5:30 PM"],
      saturdayVigil: ["4:00 PM", "5:30 PM (January–March only)"],
      weekday: ["9:00 AM (Monday–Friday)"],
      holyDays: []
    },
    confessions: "Saturday in the chapel, ending at 3:30 PM. Check the current parish bulletin for the start time.",
    languages: ["English", "Spanish"],
    uberTip: "Enjoy breakfast at Celebration Lakeside following morning Mass before heading into the parks.",
    lat: 28.3183,
    lng: -81.5422
  },
  {
    id: "st-faustina-clermont",
    name: "St. Faustina Catholic Church",
    diocese: "Diocese of Orlando",
    rite: "Roman Rite (Novus Ordo)",
    traditionCategory: "roman",
    tagline: "Convenient for Disney's Western Gateway & Flamingo Crossings",
    address: "15551 N. Boggy Marsh Rd, Clermont, FL 34714",
    distance: "10-15 minutes from Flamingo Crossings & Western WDW resorts",
    phone: "(352) 515-9297",
    website: "https://www.stfaustina.org",
    isFlagship: false,
    description: "Dedicated to the Apostle of Divine Mercy, St. Faustina is located on North Boggy Marsh Road in south Clermont, ideal for families staying in vacation rental villas and Western WDW hotels.",
    liturgyNotes: "Warm, family-friendly Roman Rite liturgies with regular recitation of the Divine Mercy Chaplet.",
    features: [
      "Divine Mercy Chaplet prayed regularly",
      "Spacious newly built permanent church with warm community atmosphere",
      "Close to Western Way Disney entrance"
    ],
    massSchedule: {
      sunday: ["7:30 AM", "9:30 AM", "11:30 AM", "5:00 PM (Spanish)"],
      saturdayVigil: ["4:00 PM"],
      weekday: ["8:00 AM (Monday – Friday)"],
      holyDays: ["8:00 AM", "7:00 PM"]
    },
    confessions: "Saturday: 3:00 PM - 3:45 PM",
    languages: ["English", "Spanish"],
    uberTip: "Direct quick route via Western Way into Animal Kingdom.",
    lat: 28.3756,
    lng: -81.6689
  },
  {
    id: "holy-family-orlando",
    name: "Holy Family Catholic Church",
    diocese: "Diocese of Orlando",
    rite: "Roman Rite (Novus Ordo)",
    traditionCategory: "roman",
    tagline: "Vibrant Parish on Restaurant Row / Dr. Phillips",
    address: "5125 S Apopka Vineland Rd, Orlando, FL 32819",
    distance: "15 minutes from Magic Kingdom & Contemporary / Grand Floridian",
    phone: "(407) 876-2211",
    website: "https://holyfamilyorlando.org/mass-times/",
    isFlagship: false,
    description: "A large, vibrant Catholic community located north of Disney World in the Dr. Phillips district. Renowned for rich musical liturgy, perpetual adoration chapel, and active parish life.",
    liturgyNotes: "Active liturgies in English and Spanish with solemn choir.",
    features: [
      "24/7 Perpetual Adoration Chapel",
      "Rich choir and sacred music program",
      "Located near famous Orlando Restaurant Row"
    ],
    massSchedule: {
      sunday: ["7:00 AM", "8:30 AM", "10:30 AM", "12:30 PM", "5:00 PM"],
      saturdayVigil: ["5:00 PM"],
      weekday: ["6:30 AM (Mon–Fri)", "8:30 AM (Mon–Sat)"],
      holyDays: []
    },
    confessions: "Monday–Saturday after 8:30 AM Mass (about 9:15 AM); Saturday at 4:00 PM",
    languages: ["English", "Spanish"],
    uberTip: "Great Sunday Mass option if you want to dine along Sand Lake Road's Restaurant Row afterwards.",
    lat: 28.4842,
    lng: -81.5034
  },
  {
    id: "st-james-cathedral",
    name: "St. James Catholic Cathedral",
    diocese: "Diocese of Orlando (Cathedral)",
    rite: "Roman Rite (Novus Ordo)",
    traditionCategory: "roman",
    tagline: "Mother Church of the Diocese of Orlando",
    address: "215 N Orange Ave, Orlando, FL 32801",
    distance: "20-25 minutes from WDW (Downtown Orlando)",
    phone: "(407) 422-2005",
    website: "https://www.stjamesorlando.org",
    isFlagship: false,
    description: "The historical seat of the Bishop of Orlando. If your family enjoys historic downtown architecture, pipe organs, and magnificent cathedral liturgies, a visit to St. James is a memorable pilgrimage experience.",
    liturgyNotes: "Cathedral solemn liturgies with grand pipe organ and bishop solemnities.",
    features: [
      "Historic Cathedral of Central Florida",
      "Solemn Bishop liturgies and pipe organ",
      "Downtown cultural district location"
    ],
    massSchedule: {
      sunday: ["8:00 AM", "10:00 AM", "12:00 PM (Spanish)", "5:00 PM"],
      saturdayVigil: ["5:00 PM"],
      weekday: ["7:30 AM (Monday – Friday)", "12:10 PM (Monday – Friday)"],
      holyDays: ["7:30 AM", "12:10 PM", "7:00 PM (Bilingual)"]
    },
    confessions: "Monday – Friday: 11:30 AM - 12:00 PM",
    languages: ["English", "Spanish"],
    uberTip: "Easy highway access via I-4 East from Disney resorts.",
    lat: 28.5447,
    lng: -81.3792
  },
  {
    id: "st-boniface-anaheim",
    name: "St. Boniface Catholic Church (Disneyland / California)",
    diocese: "Diocese of Orange",
    rite: "Roman Rite (Novus Ordo)",
    traditionCategory: "roman",
    tagline: "Primary Catholic Parish for Disneyland Resort Guests",
    address: "120 N Janss St, Anaheim, CA 92805",
    distance: "5-8 minutes from Disneyland Park & Disney California Adventure",
    phone: "(714) 956-3110",
    website: "https://saintboniface.us",
    isFlagship: false,
    description: "Serving Disneyland travelers for decades, St. Boniface offers frequent weekend Masses in English, Spanish, and Vietnamese, located just moments from the Disneyland main gate.",
    liturgyNotes: "Vibrant multicultural liturgies serving Disneyland tourists.",
    features: [
      "Closest Catholic parish to Disneyland Resort",
      "Multicultural liturgies with vibrant music",
      "Convenient morning & evening Mass times"
    ],
    massSchedule: {
      sunday: ["6:30 AM", "8:00 AM", "9:30 AM (Spanish)", "11:00 AM", "12:30 PM (Spanish)", "5:00 PM", "6:30 PM (Vietnamese)"],
      saturdayVigil: ["5:00 PM", "6:30 PM (Vietnamese)"],
      weekday: ["6:30 AM", "8:30 AM (Mon-Fri)"],
      holyDays: ["6:30 AM", "8:30 AM", "7:00 PM (Bilingual)"]
    },
    confessions: "Saturday: 3:30 PM - 4:30 PM",
    languages: ["English", "Spanish", "Vietnamese"],
    uberTip: "Less than $10 rideshare from Disneyland resort hotels.",
    lat: 33.8378,
    lng: -117.9103
  }
];
