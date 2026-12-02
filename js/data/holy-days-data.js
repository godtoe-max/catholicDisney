// Catholic Disney: Holy Days of Obligation, Abstinence Rules & Disney Dining Guide
// Comprehensive liturgical tracking across 4 traditions: Roman (USCCB), TLM (1962), Byzantine, and Anglican Ordinariate

export const TRADITIONS_LITURGICAL = {
  roman: {
    id: "roman",
    name: "Roman Rite (USCCB / Orlando Diocese)",
    icon: "🇻🇦",
    subtitle: "Standard US Ordinary Form & Florida Province of Miami Rules",
    description: "Follows the United States Conference of Catholic Bishops (USCCB) canon law calendar and Province of Miami provincial decisions (such as the celebration of Ascension on Sunday).",
    churchInfo: {
      parishName: "Basilica of the National Shrine of Mary, Queen of the Universe",
      shortName: "Basilica of Mary Queen of the Universe",
      address: "8300 Vineland Ave, Orlando, FL 32821",
      distance: "4.2 miles from Disney (approx. 10–12 min drive)",
      liturgyType: "Solemn Mass (Ordinary Form)",
      sundayMassTitle: "Sunday Mass",
      sundayTimes: "8:00 AM, 10:00 AM, and noon (Saturday vigil: 6:00 PM)",
      defaultTime: "8:00 AM",
      confessions: "Sunday: 9:00 AM–noon; Saturday: 10:00 AM–4:00 PM; check the Basilica for weekday hours",
      transitBufferMin: 45,
      postMassGateArrival: "9:40 AM",
      specialNotes: "10-station outdoor Rosary Garden, Eucharistic Adoration Chapel & Sacred Art Museum",
      altParish: "Corpus Christi Catholic Church (Celebration, FL - 6.8 mi)"
    },
    holyDays: [
      {
        feast: "Solemnity of Mary, Mother of God",
        date: "January 1",
        month: 1,
        day: 1,
        isObligation: true,
        abrogationRule: "Abrogated (not of obligation) if falling on a Saturday or Monday in the USA.",
        notes: "Celebrates the Divine Maternity of the Theotokos. Octave of the Nativity.",
        massAtDisney: "Check the Basilica’s current bulletin for January 1 Mass times.",
        scheduleVerificationUrl: "https://donate.mqus.org/this-weeks-bulletin",
        verifiedSchedule: {
          year: 2027,
          time: "9:00 AM",
          times: "9:00 AM and noon (English)",
          url: "https://massintentions.com/calendars/external/125?date=2027-01-01"
        }
      },
      {
        feast: "The Ascension of the Lord",
        date: "Transferred to 7th Sunday of Easter (Florida)",
        month: 5,
        day: "Varies (Easter + 43 days)",
        isObligation: true,
        abrogationRule: "Fulfilled at Sunday Mass.",
        notes: "In the Ecclesiastical Province of Miami (including the Diocese of Orlando), the solemnity is permanently transferred to the Seventh Sunday of Easter.",
        massAtDisney: "Attending any regular Sunday Mass fulfills this obligation."
      },
      {
        feast: "The Assumption of the Blessed Virgin Mary",
        date: "August 15",
        month: 8,
        day: 15,
        isObligation: true,
        abrogationRule: "Abrogated if falling on a Saturday or Monday.",
        notes: "Celebrates Mary being assumed body and soul into heavenly glory. High summer Disney crowds.",
        massAtDisney: "Holy Day Masses at Basilica Mary Queen of the Universe (8:30 AM & 12:15 PM)."
      },
      {
        feast: "All Saints' Day",
        date: "November 1",
        month: 11,
        day: 1,
        isObligation: true,
        abrogationRule: "Abrogated if falling on a Saturday or Monday.",
        notes: "Honoring all the saints in heaven, known and unknown. Day after Halloween in the parks.",
        massAtDisney: "Basilica Mary Queen of the Universe celebrates Holy Day Masses."
      },
      {
        feast: "The Immaculate Conception of the Blessed Virgin Mary",
        date: "December 8",
        month: 12,
        day: 8,
        isObligation: true,
        abrogationRule: "Patronal Feastday of the United States. Obligation remains even if celebrated on adjacent days, per USCCB norm.",
        notes: "Patronal Feast of the USA. If Dec 8 falls on an Advent Sunday, the liturgy transfers to Monday Dec 9.",
        massAtDisney: "Check the Basilica’s current bulletin for December 8 Mass times.",
        scheduleVerificationUrl: "https://donate.mqus.org/this-weeks-bulletin",
        verifiedSchedule: {
          year: 2026,
          time: "9:00 AM",
          times: "9:00 AM, noon, and 6:00 PM (English)",
          url: "https://massintentions.com/calendars/external/125?date=2026-12-01"
        }
      },
      {
        feast: "The Nativity of the Lord (Christmas)",
        date: "December 25",
        month: 12,
        day: 25,
        isObligation: true,
        abrogationRule: "Always of strict obligation. Never abrogated regardless of day of week.",
        notes: "Christmas Day. Very high Disney attendance. Plan Mass attendance well in advance.",
        massAtDisney: "Check the Basilica’s current bulletin for Christmas Eve and Christmas Day Mass times.",
        scheduleVerificationUrl: "https://donate.mqus.org/this-weeks-bulletin",
        verifiedSchedule: {
          year: 2026,
          time: "8:00 AM",
          times: "8:00 AM, 10:00 AM, and noon (English); 2:00 PM (Polish, on the Basilica’s Christmas schedule but not on its Mass intentions calendar); 4:00 PM (Portuguese)",
          url: "https://maryqueenoftheuniverse.org/upcoming-events/christmas-eve-christmas-day/",
          eveTimes: "Christmas Eve 2026 at the Basilica: 4:00 PM, 6:00 PM, and 10:00 PM (English); 8:00 PM (Spanish). The Mass intentions calendar also lists 9:00 AM at the Basilica and a separate 5:00 PM Disney Mass without a confirmed venue or access details."
        }
      }
    ],
    abstinenceRules: {
      summary: "Ash Wednesday & Good Friday (Fast & Abstinence); All Lenten Fridays (Strict Meat Abstinence); All Other Fridays (Penance).",
      details: [
        {
          title: "Ash Wednesday & Good Friday",
          rule: "Mandatory Fasting & Abstinence",
          ages: "Fasting: 18 to 59 • Abstinence: 14 and older",
          guidance: "One full meal and two smaller collations (not equaling a full meal). Complete abstinence from warm-blooded meat."
        },
        {
          title: "All Fridays of Lent",
          rule: "Mandatory Meat Abstinence",
          ages: "Ages 14 and older",
          guidance: "No meat (beef, pork, chicken). Fish, seafood, eggs, dairy, and plant-based foods are fully permitted."
        },
        {
          title: "Fridays Outside of Lent",
          rule: "Day of Penance (Meat Abstinence or Substituted Penance)",
          ages: "All Catholics",
          guidance: "In the United States, bishops permit substituting another substantial penance or act of charity, but traditional meat abstinence is praised and encouraged."
        }
      ]
    }
  },

  tlm: {
    id: "tlm",
    name: "Traditional Latin Mass (1962 Roman Missal)",
    icon: "☩",
    subtitle: "Traditional Roman Calendar & Classical Fasting Rules",
    description: "Follows the traditional liturgical calendar of the 1962 Missale Romanum and classic 1917/1962 Code of Canon Law fasting practices.",
    churchInfo: {
      parishName: "All Souls Historic Chapel / Central Florida Latin Mass",
      shortName: "All Souls Historic Chapel (TLM)",
      address: "800 S Oak Ave, Sanford, FL 32771",
      distance: "Approx. 35–40 min drive from Walt Disney World",
      liturgyType: "Traditional Latin Mass (1962 Missale Romanum)",
      sundayMassTitle: "Traditional Latin Mass (TLM)",
      sundayTimes: "2:00 PM at the Historic Chapel (1st & 3rd Sundays: Low Mass; 2nd & 4th: High Mass; 5th: alternating)",
      defaultTime: "2:00 PM",
      sundayScheduleUrl: "https://www.asccsanford.org/mass-times",
      sundayPlanNote: "Low Mass on the first and third Sundays; High Mass on the second and fourth. Check the parish for fifth Sundays and exceptions. The 8:00 AM Mass is at the separate Main Church.",
      confessions: "Check the parish schedule for listed times or contact the parish for an appointment.",
      transitBufferMin: 55,
      specialNotes: "Reverent ad orientem liturgy, Gregorian chant, traditional Latin vestments & altar rail communion",
      altParish: "Queen of Peace Catholic Church (Ocala, FL - Diocesan TLM)"
    },
    holyDays: [
      {
        feast: "Circumcision of Our Lord & Octave of Nativity",
        date: "January 1",
        month: 1,
        day: 1,
        isObligation: true,
        abrogationRule: "Traditional Holy Day of Obligation (1st Class).",
        notes: "Celebrates Christ's circumcision and shedding of blood for our salvation.",
        massAtDisney: "TLM celebrated at Queen of Peace (Ocala) or All Souls (Sanford) in Central Florida."
      },
      {
        feast: "Ascension Thursday",
        date: "40 Days after Easter (Always Thursday)",
        month: 5,
        day: "Thursday",
        isObligation: true,
        abrogationRule: "Strictly celebrated on Thursday (no transfer to Sunday in TLM).",
        notes: "Traditional 1st Class Feast celebrating Christ's bodily ascension into heaven.",
        massAtDisney: "Attend Thursday TLM in Central Florida or early parish Mass."
      },
      {
        feast: "Assumption of the Blessed Virgin Mary",
        date: "August 15",
        month: 8,
        day: 15,
        isObligation: true,
        abrogationRule: "Traditional Holy Day of Obligation.",
        notes: "1st Class Feast with traditional blessing of herbs and fruits.",
        massAtDisney: "Check local Central Florida TLM chapel schedules."
      },
      {
        feast: "All Saints (Festum Omnium Sanctorum)",
        date: "November 1",
        month: 11,
        day: 1,
        isObligation: true,
        abrogationRule: "Traditional Holy Day of Obligation.",
        notes: "Preceded by the traditional Vigil of All Saints (Oct 31 fast/abstinence day).",
        massAtDisney: "High Mass celebrated at regional TLM apostolates."
      },
      {
        feast: "Immaculate Conception of the B.V.M.",
        date: "December 8",
        month: 12,
        day: 8,
        isObligation: true,
        abrogationRule: "Principal Patroness of the United States.",
        notes: "1st Class Feast with white vestments celebrating Mary's preservation from original sin.",
        massAtDisney: "Central Florida traditional apostolates."
      },
      {
        feast: "Nativity of Our Lord (Christmas)",
        date: "December 25",
        month: 12,
        day: 25,
        isObligation: true,
        abrogationRule: "Always of obligation.",
        notes: "Priests traditionally offer three Masses (Midnight, Dawn, Day).",
        massAtDisney: "Solemn Midnight TLM offered in the Orlando/Central Florida region."
      }
    ],
    abstinenceRules: {
      summary: "All Fridays of the Year (Strict Meat Abstinence); Ember Days; Vigils of Major Feasts.",
      details: [
        {
          title: "All Fridays of the Entire Year",
          rule: "Universal Meat Abstinence",
          ages: "Age 7 and older (traditional law) / 14 and older",
          guidance: "Universal abstinence from meat on all Fridays of the year (unless a 1st Class Holy Day falls on Friday)."
        },
        {
          title: "Ember Days (Quatuor Tempora)",
          rule: "Fasting & Partial/Complete Abstinence",
          ages: "Wednesday, Friday, Saturday of Ember Weeks",
          guidance: "Occurs 4 times a year (Advent, Lent, Pentecost, September). Friday is complete abstinence; Wed & Sat partial abstinence."
        },
        {
          title: "Vigils of Major Feasts",
          rule: "Fast & Abstinence",
          ages: "Ages 21–59 (fast), 7+ (abstinence)",
          guidance: "Traditional fasting on the Vigils of Christmas (Dec 24), Pentecost, Assumption (Aug 14), and All Saints (Oct 31)."
        }
      ]
    }
  },

  byzantine: {
    id: "byzantine",
    name: "Byzantine Catholic Rite (Ruthenian / Ukrainian)",
    icon: "☦️",
    subtitle: "Eastern Catholic Feasts of Precept & Great Fast",
    description: "Follows the Byzantine Ruthenian Metropolia and Eastern Catholic liturgical canons with Great Feasts and traditional seasonal fasts.",
    churchInfo: {
      parishName: "St. Nicholas of Myra Byzantine Catholic Church",
      shortName: "St. Nicholas Byzantine Catholic Church",
      address: "5135 Sand Lake Rd, Orlando, FL 32819",
      distance: "12 miles from Disney (approx. 18–20 min drive)",
      liturgyType: "Divine Liturgy of St. John Chrysostom",
      sundayMassTitle: "Sunday Divine Liturgy",
      sundayTimes: "10:30 AM (Divine Liturgy of St. John Chrysostom)",
      defaultTime: "10:30 AM",
      sundayScheduleUrl: "https://orlandobyzantine.com/",
      sundayPlanNote: "For confession, arrive at least 30 minutes early and tell the greeter. Separately scheduled Vespers does not include the Eucharist.",
      confessions: "Arrive at least 30 minutes before Sunday Divine Liturgy and tell the greeter.",
      transitBufferMin: 50,
      specialNotes: "Traditional Byzantine iconostasis, incense, sung congregational chant, anointing on feast days",
      altParish: "St. Mary's Ukrainian Catholic Church (Apopka, FL)"
    },
    holyDays: [
      {
        feast: "Nativity of the Theotokos",
        date: "September 8",
        month: 9,
        day: 8,
        isObligation: true,
        abrogationRule: "Solemn Holy Day of Precept.",
        notes: "First Great Feast of the Byzantine liturgical year (which begins Sept 1).",
        massAtDisney: "Divine Liturgy at St. Nicholas of Myra Byzantine Catholic Church (Orlando, FL)."
      },
      {
        feast: "Exaltation of the Holy Cross",
        date: "September 14",
        month: 9,
        day: 14,
        isObligation: true,
        abrogationRule: "Feast of Precept & Strict Fast Day.",
        notes: "Veneration of the Life-Giving Cross. Strict fast from meat and dairy.",
        massAtDisney: "St. Nicholas Byzantine Church in Orlando."
      },
      {
        feast: "Entrance of the Theotokos into the Temple",
        date: "November 21",
        month: 11,
        day: 21,
        isObligation: true,
        abrogationRule: "Great Feast of Precept.",
        notes: "Falls during the Philip's Fast (Nativity Fast).",
        massAtDisney: "Orlando Byzantine parish."
      },
      {
        feast: "Nativity of Our Lord (Christmas)",
        date: "December 25",
        month: 12,
        day: 25,
        isObligation: true,
        abrogationRule: "Solemn Holy Day of Precept.",
        notes: "Preceded by the traditional Holy Supper (Svyat Vechir) on Christmas Eve.",
        massAtDisney: "Great Compline and Divine Liturgy of St. Basil the Great at St. Nicholas."
      },
      {
        feast: "Theophany of Our Lord (Epiphany)",
        date: "January 6",
        month: 1,
        day: 6,
        isObligation: true,
        abrogationRule: "Solemn Holy Day of Precept.",
        notes: "Great Blessing of Water commemorating Christ's baptism in the Jordan.",
        massAtDisney: "St. Nicholas Byzantine Church (Orlando)."
      },
      {
        feast: "Meeting of Our Lord in the Temple",
        date: "February 2",
        month: 2,
        day: 2,
        isObligation: true,
        abrogationRule: "Feast of Precept.",
        notes: "Traditional blessing of candles (Candlemas).",
        massAtDisney: "St. Nicholas Byzantine Church."
      },
      {
        feast: "Annunciation of the Theotokos",
        date: "March 25",
        month: 3,
        day: 25,
        isObligation: true,
        abrogationRule: "Solemn Holy Day of Precept.",
        notes: "Even during Great Lent, fish, wine, and oil are traditionally permitted on this feast.",
        massAtDisney: "St. Nicholas Byzantine Church."
      },
      {
        feast: "Ascension of Our Lord",
        date: "40 Days after Pascha (Thursday)",
        month: 5,
        day: "Thursday",
        isObligation: true,
        abrogationRule: "Solemn Feast of Precept.",
        notes: "Celebrated on Thursday across all Eastern Catholic jurisdictions.",
        massAtDisney: "St. Nicholas Byzantine Church."
      },
      {
        feast: "Holy Apostles Peter and Paul",
        date: "June 29",
        month: 6,
        day: 29,
        isObligation: true,
        abrogationRule: "Feast of Precept.",
        notes: "Concludes the Apostles' Fast (Peter & Paul Fast).",
        massAtDisney: "St. Nicholas Byzantine Church."
      },
      {
        feast: "Dormition of the Theotokos",
        date: "August 15",
        month: 8,
        day: 15,
        isObligation: true,
        abrogationRule: "Solemn Holy Day of Precept.",
        notes: "Concludes the two-week Dormition Fast. Traditional blessing of flowers and herbs.",
        massAtDisney: "St. Nicholas Byzantine Church."
      }
    ],
    abstinenceRules: {
      summary: "Wednesdays & Fridays (Meat Abstinence); Pure Monday & Great Friday (Strict Fast); 4 Fasting Seasons.",
      details: [
        {
          title: "Wednesdays & Fridays Throughout the Year",
          rule: "Traditional Abstinence from Meat",
          ages: "All faithful",
          guidance: "Wednesdays commemorate Christ's betrayal; Fridays commemorate the Crucifixion. Abstinence from meat."
        },
        {
          title: "Pure Monday & Great and Holy Friday",
          rule: "Strict Fast & Complete Abstinence",
          ages: "All adults",
          guidance: "Strict fast with abstinence from meat, poultry, eggs, and dairy products."
        },
        {
          title: "The Four Fasting Seasons",
          rule: "Ascetical Seasons of Prayer & Fasting",
          ages: "Community practice",
          guidance: "Great Fast (Lent), Philip's Fast (Nov 15–Dec 24), Apostles' Fast (after Pentecost), and Dormition Fast (Aug 1–14)."
        }
      ]
    }
  },

  ordinariate: {
    id: "ordinariate",
    name: "Anglican Ordinariate (Chair of St. Peter)",
    icon: "🇬🇧",
    subtitle: "Divine Worship & English Catholic Patrimony",
    description: "Follows the Ordo of the Personal Ordinariate of the Chair of St. Peter, restoring traditional English Catholic liturgical customs.",
    churchInfo: {
      parishName: "Incarnation Catholic Church (Ordinariate Community)",
      shortName: "Incarnation Catholic Church (Ordinariate)",
      address: "1515 Edgewater Dr, Orlando, FL 32804",
      distance: "18 miles from Disney (approx. 25 min drive)",
      liturgyType: "Divine Worship: The Missal (Sacral English)",
      sundayMassTitle: "Divine Worship Sunday Mass",
      sundayTimes: "10:15 AM (Solemn Mass with English Choral Patrimony)",
      defaultTime: "10:15 AM Divine Worship Mass",
      confessions: "9:30 AM – 10:00 AM before Sunday Mass",
      transitBufferMin: 50,
      postMassGateArrival: "12:30 PM",
      specialNotes: "Coverdale psalms, Cranmerian prayers of humble access, traditional choral music & ad orientem",
      altParish: "Basilica of Mary Queen of the Universe (Alternative close to parks)"
    },
    holyDays: [
      {
        feast: "Solemnity of Holy Mary, Mother of God",
        date: "January 1",
        month: 1,
        day: 1,
        isObligation: true,
        abrogationRule: "Holy Day of Obligation.",
        notes: "Divine Worship Missal liturgy.",
        massAtDisney: "Incarnation Catholic Church (Orlando Ordinariate Community)."
      },
      {
        feast: "Ascension Thursday",
        date: "40 Days after Easter (Thursday)",
        month: 5,
        day: "Thursday",
        isObligation: true,
        abrogationRule: "Observed on Thursday in the Ordinariate.",
        notes: "Solemn Evensong and Divine Worship Mass.",
        massAtDisney: "Incarnation Catholic Church (Orlando)."
      },
      {
        feast: "Assumption of the Blessed Virgin Mary",
        date: "August 15",
        month: 8,
        day: 15,
        isObligation: true,
        abrogationRule: "Holy Day of Obligation.",
        notes: "Lady Day of the Late Summer in English patrimony.",
        massAtDisney: "Incarnation Catholic Church."
      },
      {
        feast: "All Saints' Day",
        date: "November 1",
        month: 11,
        day: 1,
        isObligation: true,
        abrogationRule: "Holy Day of Obligation.",
        notes: "Preceded by All Hallows' Eve; followed by All Souls' Day.",
        massAtDisney: "Incarnation Catholic Church."
      },
      {
        feast: "The Immaculate Conception",
        date: "December 8",
        month: 12,
        day: 8,
        isObligation: true,
        abrogationRule: "Holy Day of Obligation.",
        notes: "Patronal Solemnity of the Americas.",
        massAtDisney: "Incarnation Catholic Church."
      },
      {
        feast: "Christmas Day (The Nativity of Our Lord)",
        date: "December 25",
        month: 12,
        day: 25,
        isObligation: true,
        abrogationRule: "Always of Obligation.",
        notes: "Festival of Nine Lessons and Carols & Solemn Christmas Mass.",
        massAtDisney: "Incarnation Catholic Church."
      }
    ],
    abstinenceRules: {
      summary: "All Fridays of the Year (Penance / Meat Abstinence); Ash Wednesday & Good Friday (Fast & Abstinence); Ember & Rogation Days.",
      details: [
        {
          title: "All Fridays of the Year",
          rule: "Days of Penance & Traditional Meat Abstinence",
          ages: "All faithful",
          guidance: "Observed through abstinence from meat or alternative substantial penitential practice."
        },
        {
          title: "Ash Wednesday & Good Friday",
          rule: "Fast and Abstinence",
          ages: "Ages 18–59 (fast), 14+ (abstinence)",
          guidance: "Fasting and total abstinence from meat."
        },
        {
          title: "Ember Days & Rogation Days",
          rule: "Traditional Days of Prayer, Fasting & Rogation",
          ages: "Faithful observance",
          guidance: "Spring Rogation Days (before Ascension) and Seasonal Ember Days for vocations and harvest blessings."
        }
      ]
    }
  }
};

// Curated Disney Theme Park Dining Guide for Friday & Lenten Abstinence Days
export const DISNEY_ABSTINENCE_DINING = [
  {
    park: "Magic Kingdom",
    parkId: 6,
    icon: "🏰",
    restaurant: "Columbia Harbour House",
    land: "Liberty Square",
    type: "Quick-Service",
    seafoodHighlights: "Fried Fisherman's Platter, Grilled Salmon with Green Beans, Lobster Roll, Plant-based Crab Cake.",
    catholicTip: "Head to the quiet upstairs dining room with views of Liberty Square for a peaceful family meal before your Queue Rosary!"
  },
  {
    park: "Magic Kingdom",
    parkId: 6,
    icon: "🏰",
    restaurant: "Pecos Bill Tall Tale Inn and Cafe",
    land: "Frontierland",
    type: "Quick-Service",
    seafoodHighlights: "Fajita Platters with grilled vegetables, rice, beans, guacamole, and queso.",
    catholicTip: "Hearty, filling meatless Mexican options that easily fuel hungry kids all afternoon."
  },
  {
    park: "EPCOT",
    parkId: 5,
    icon: "🌐",
    restaurant: "Yorkshire County Fish Shop",
    land: "World Showcase (United Kingdom)",
    type: "Quick-Service",
    seafoodHighlights: "World-famous crispy Beer-Battered Fish & Chips with tartar sauce.",
    catholicTip: "Enjoy your fish & chips at the waterside promenade tables overlooking World Showcase Lagoon."
  },
  {
    park: "EPCOT",
    parkId: 5,
    icon: "🌐",
    restaurant: "Sunshine Seasons",
    land: "World Nature (The Land Pavilion)",
    type: "Quick-Service",
    seafoodHighlights: "Oak-Grilled Salmon with mashed potatoes, Asian Vegetable Noodle Bowl, Mediterranean Salad.",
    catholicTip: "Air-conditioned indoor seating right next to Living with the Land. Perfect retreat during the 1:00 PM Florida heat!"
  },
  {
    park: "EPCOT",
    parkId: 5,
    icon: "🌐",
    restaurant: "Katsura Grill",
    land: "World Showcase (Japan Pavilion)",
    type: "Quick-Service",
    seafoodHighlights: "Shrimp Tempura Udon, Vegetable Roll, Salmon Sushi, Edamame.",
    catholicTip: "Dine in the quiet hilltop Japanese garden next to the koi pond and cascading waterfalls."
  },
  {
    park: "Hollywood Studios",
    parkId: 7,
    icon: "🎬",
    restaurant: "Docking Bay 7 Food and Cargo",
    land: "Star Wars: Galaxy's Edge",
    type: "Quick-Service",
    seafoodHighlights: "Pirjanad Hot Casserole, Felucian Kefta Spread (plant-based meatballs & hummus with pita).",
    catholicTip: "Spacious shaded indoor hangar seating with plenty of nutritious meatless fuel."
  },
  {
    park: "Hollywood Studios",
    parkId: 7,
    icon: "🎬",
    restaurant: "ABC Commissary",
    land: "Commissary Lane",
    type: "Quick-Service",
    seafoodHighlights: "Shrimp Tacos with cabbage slaw and chipotle mayo, California Burger (plant-based).",
    catholicTip: "One of the best-reviewed quick-service restaurants in Hollywood Studios with powerful air conditioning."
  },
  {
    park: "Animal Kingdom",
    parkId: 8,
    icon: "🌳",
    restaurant: "Satu'li Canteen",
    land: "Pandora - The World of Avatar",
    type: "Quick-Service",
    seafoodHighlights: "Chili-Garlic Fried Tofu Bowl with hearty vegetable quinoa base, Ocean Fish specialties.",
    catholicTip: "Consistently ranked the best quick-service food in all of Disney World. Healthy and delicious on fast days."
  },
  {
    park: "Animal Kingdom",
    parkId: 8,
    icon: "🌳",
    restaurant: "Yak & Yeti Local Food Cafes",
    land: "Asia",
    type: "Quick-Service",
    seafoodHighlights: "Vegetable Fried Rice, Vegetable Egg Rolls, Crispy Honey Shrimp.",
    catholicTip: "Shaded outdoor seating next to the Anandapur Riverfront path."
  },
  {
    park: "Near Disney / Orlando",
    parkId: 0,
    icon: "⛪",
    restaurant: "Cookes of Dublin & Raglan Road",
    land: "Disney Springs (Near Basilica)",
    type: "Casual & Table-Service",
    seafoodHighlights: "Famous Dubliner Irish Fish & Chips, Atlantic Salmon, Seafood Chowder.",
    catholicTip: "Just 8 minutes from the Basilica of Mary Queen of the Universe. A Friday meal stop after the noon Mass."
  }
];

// Disneyland Resort (California) Meatless & Friday Abstinence Dining Guide
export const DISNEYLAND_ABSTINENCE_DINING = [
  {
    park: "Disneyland Park",
    parkId: 16,
    icon: "🏰",
    restaurant: "Harbour Galley",
    land: "Critter Country / Rivers of America",
    type: "Quick-Service",
    seafoodHighlights: "Fresh Clam Chowder in a Boudin Sourdough Bowl, Lobster Roll with kettle chips.",
    catholicTip: "Enjoy your chowder on the quiet waterfront patio overlooking Fowler's Harbor and the Sailing Ship Columbia."
  },
  {
    park: "Disneyland Park",
    parkId: 16,
    icon: "🏰",
    restaurant: "Rancho del Zocalo Restaurante",
    land: "Frontierland",
    type: "Quick-Service",
    seafoodHighlights: "Cheese Enchiladas with rice and beans, Baja Fish Tacos, Fresh Garden Guacamole.",
    catholicTip: "Beautiful Spanish hacienda courtyard with bubbling tile fountains and plenty of cool shade."
  },
  {
    park: "Disneyland Park",
    parkId: 16,
    icon: "🏰",
    restaurant: "Bengal Barbecue",
    land: "Adventureland",
    type: "Quick-Service",
    seafoodHighlights: "Grilled Vegetable Skewers (Zucchini, Yellow Squash, Red Onion, Pepper) with savory glaze.",
    catholicTip: "Quick, protein-rich meatless bite directly across from the Indiana Jones queue."
  },
  {
    park: "Disneyland Park",
    parkId: 16,
    icon: "🏰",
    restaurant: "Alien Pizza Planet",
    land: "Tomorrowland",
    type: "Quick-Service",
    seafoodHighlights: "Three-Cheese Pizza, Celestial Vegetable Caprese Salad, Penne with Marinara.",
    catholicTip: "High-capacity air-conditioned seating. Excellent option for feeding large families on Friday."
  },
  {
    park: "Disney California Adventure",
    parkId: 17,
    icon: "🎡",
    restaurant: "Pacific Wharf Cafe & Sourdough Bakery",
    land: "San Fransokyo Square",
    type: "Quick-Service",
    seafoodHighlights: "Signature clam chowder or creamy tomato basil soup served in warm freshly baked San Francisco sourdough.",
    catholicTip: "Outdoor patio tables with sea breezes honoring the spirit of St. Francis of Assisi."
  },
  {
    park: "Disney California Adventure",
    parkId: 17,
    icon: "🎡",
    restaurant: "Lucky Fortune Cookery",
    land: "San Fransokyo Square",
    type: "Quick-Service",
    seafoodHighlights: "Crispy Tofu Rice Bowl with spicy garlic or teriyaki glaze, Steamed Edamame.",
    catholicTip: "Nutritious and delicious plant-based lunch to keep family energy high without meat."
  },
  {
    park: "Disney California Adventure",
    parkId: 17,
    icon: "🎡",
    restaurant: "Flo's V8 Cafe",
    land: "Cars Land",
    type: "Quick-Service",
    seafoodHighlights: "Impossible Burger with fries, House-made Garden Green Salad with balsamic dressing.",
    catholicTip: "Sit in the rear sunroom with panoramic picture-window views of Radiator Springs Racers soaring over the canyon."
  },
  {
    park: "Downtown Disney / Anaheim",
    parkId: 0,
    icon: "⛪",
    restaurant: "Naples Ristorante e Bar",
    land: "Downtown Disney (Walking distance)",
    type: "Table-Service & Walk-up",
    seafoodHighlights: "Authentic Neapolitan Margherita Pizza, Quattro Formaggi, Calamari Fritti, Spaghetti alla Puttanesca.",
    catholicTip: "Only a 5-minute walk from the Disneyland Esplanade. Perfect Friday family feast before or after evening touring."
  }
];
