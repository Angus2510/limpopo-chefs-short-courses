export type Category =
  | "Fundamentals"
  | "Baking"
  | "Pastry"
  | "World Cuisine"
  | "Dining & Wine"
  | "Events & Experiences";

export type Campus = "Mokopane" | "Polokwane";

export const CAMPUSES: Campus[] = ["Mokopane", "Polokwane"];

export const COURSE_START_TIMES: Record<string, string> = {
  "cooking-club-aug": "17:30",
  "cooking-club-sep": "17:30",
  "cooking-club-oct": "17:30",
  "cooking-club-nov": "17:30",
  "barista-croissants": "09:00",
  "gourmet-cookies": "09:00",
  "gourmet-cookies-mokopane": "09:00",
  "canvas-cakes": "09:00",
  "macaron-class-polokwane": "09:00",
  "macaron-class-mokopane": "09:00",
  "sushi-class": "09:00",
  "sushi-class-mokopane": "09:00",
  "chef-for-a-day-2027-jan": "09:00",
  "chef-for-a-day-2027-may": "09:00",
  "introduction-to-baking-2027-jan": "08:00",
  "monthly-cooking-club-2027": "17:30",
  "intermediate-baking-2027-feb": "08:00",
  "cake-day-2027-feb": "09:00",
  "advanced-baking-2027-may": "08:00",
  "canvas-cake-paint-and-sip-2027-apr": "09:00",
  "canvas-cake-paint-and-sip-2027-sep": "09:00",
  "longtable-dinner-2027-apr-polokwane": "17:30",
  "longtable-dinner-2027-apr-mokopane": "17:30",
  "longtable-dinner-2027-sep-polokwane": "17:30",
  "longtable-dinner-2027-sep-mokopane": "17:30",
  "monthly-cooking-club-2027-greece": "17:30",
  "monthly-cooking-club-2027-italy": "17:30",
  "monthly-cooking-club-2027-thailand": "17:30",
  "mothers-day-cupcake-bouquet-2027-may": "09:00",
  "food-photography-2027-jun": "09:00",
  "fathers-day-beef-wellington-2027-jun": "09:00",
  "monthly-cooking-club-2027-india": "17:30",
  "monthly-cooking-club-2027-france": "17:30",
  "monthly-cooking-club-2027-mexico": "17:30",
  "barista-croissants-2027-jul-polokwane": "09:00",
  "barista-croissants-2027-jul-mokopane": "09:00",
  "entrepreneurial-baking-2027-aug": "08:00",
  "monthly-cooking-club-2027-germany": "17:30",
  "sourdough-course-2027-aug": "09:00",
  "monthly-cooking-club-2027-mozambique": "17:30",
  "cheesecake-night-2027-oct": "09:00",
  "monthly-cooking-club-2027-portugal": "17:30",
  "gourmet-filled-cookies-2027-oct": "09:00",
  "monthly-cooking-club-2027-china": "17:30",
  "junior-school-holiday-cooking-2027-mar": "08:00–12:00",
  "senior-school-holiday-cooking-2027-mar": "14:00–18:00",
  "junior-healthy-holiday-cooking-2027-jul": "08:00–12:00",
  "senior-healthy-holiday-cooking-2027-jul": "14:00–18:00",
};

export const COURSE_DISCLAIMER =
  "A minimum of 10 participants is required for each course to run. If the minimum is not reached, paid bookings will be converted to a credit for the full amount paid, which may be used toward any future course. Regrettably, no refunds will be issued.";

export const CLOSED_COURSE_IDS = new Set<string>([
  "cooking-club-aug",
  "cooking-club-sep",
  "cooking-club-oct",
  "cooking-club-nov",
  "macaron-class-polokwane",
  "macaron-class-mokopane",
  "gourmet-cookies",
  "gourmet-cookies-mokopane",
  "sushi-class",
  "sushi-class-mokopane",
  "barista-croissants",
  "secret-supper",
  "potjie-competition",
  "school-holiday",
  "halloween-cooking",
  "christmas-cake",
  "canvas-cakes",
  "pastry-refresher-beginners",
  "pastry-refresher-advanced",
]);

export function isCourseClosed(course: Course) {
  if (CLOSED_COURSE_IDS.has(course.id)) return true;
  if (!course.bookingDeadline) return false;

  const todayInSouthAfrica = new Date().toLocaleDateString("en-CA", {
    timeZone: "Africa/Johannesburg",
  });

  return todayInSouthAfrica > course.bookingDeadline;
}

export interface Course {
  id: string;
  title: string;
  category: Category;
  description: string;
  duration: string;
  price: number;
  priceConfirmed?: boolean;
  bookingDeadline?: string;
  bookingDeadlineLabel?: string;
  isFundraiser?: boolean;
  bookingUnit?: {
    singular: string;
    plural: string;
  };
  bookingChoices?: Array<{
    id: string;
    label: string;
    price: number;
    maxParticipants?: number;
    timeLabel?: string;
    note?: string;
  }>;
  availableDates: string[]; // ISO: YYYY-MM-DD — empty means TBC
  maxParticipants?: number;
  instructor: string;
  includes: string[];
  emoji: string;
  cardImage?: string;
  campuses: Campus[];
}

export const CATEGORIES: Category[] = [
  "Fundamentals",
  "Baking",
  "Pastry",
  "World Cuisine",
  "Dining & Wine",
  "Events & Experiences",
];

export const COURSES: Course[] = [
  // ── July 2026 ──────────────────────────────────────────────────────────────

  // ── August 2026 ────────────────────────────────────────────────────────────

  {
    id: "cooking-club-aug",
    title: "3rd Wednesday Cooking Club: Butter Chicken & Garlic Naan",
    category: "Fundamentals",
    description:
      "Join us every month for our Budget Cooking Club. Each month, you’ll learn a new recipe, pick up new cooking skills, and enjoy a fun evening with fellow food lovers. This month’s menu is Butter Chicken served with homemade naan made from scratch. No time to cook? No problem. Simply place your order, collect your meal, and enjoy a freshly prepared homemade dinner without the effort.",
    duration: "Evening (3 hrs)",
    price: 200,
    bookingChoices: [
      {
        id: "cook-with-class",
        label: "Cook with class",
        price: 275,
        maxParticipants: 18,
        timeLabel: "Starts at 17:30",
        note: "Hands-on cooking session",
      },
      {
        id: "takeaway",
        label: "Takeaway order",
        price: 200,
        maxParticipants: 50,
        timeLabel: "Collection between 18:00-20:00",
        note: "Order for collection",
      },
    ],
    availableDates: ["2026-08-19"],
    maxParticipants: 20,
    instructor: "Chef Kelly  ",
    includes: ["All ingredients", "Tasting portions", "Recipe card"],
    emoji: "🍛",
    cardImage: "/3rdwed.jpeg",
    campuses: ["Polokwane", "Mokopane"],
  },
  {
    id: "barista-croissants",
    title: "Barista & Croissants",
    category: "Baking",
    description:
      "Learn the fundamentals of professional coffee preparation while mastering the art of buttery, flaky croissants from scratch. This hands-on class combines essential barista skills with artisan baking techniques, leaving you with the confidence to recreate café-quality favourites at home.",
    duration: "1 Day (8 hrs)",
    price: 850,
    availableDates: ["2026-08-29"],
    maxParticipants: 14,
    instructor: "Chef Kelly,& Chef Potego",
    includes: [
      "All ingredients",
      "Coffee tasting (4 styles)",
      "Recipe booklet",
      "Take-home croissants",
    ],
    emoji: "☕",
    cardImage: "/barista.jpeg",
    campuses: ["Polokwane"],
  },

  // ── September 2026 ─────────────────────────────────────────────────────────
  {
    id: "macaron-class-polokwane",
    title: "Macaron Class",
    category: "Pastry",
    description:
      "Discover the secrets to perfect French macarons from mixing and piping to baking and filling. You'll create beautiful handcrafted macarons to take home while learning tips for consistent results every time.",
    duration: "1 Day ",
    price: 450,
    availableDates: ["2026-09-05"],
    maxParticipants: 30,

    instructor: "Chef Breyton, & Chef Potego",
    includes: ["All ingredients", "Recipe booklet"],
    emoji: "🫐",
    cardImage: "/macaron.jpeg",
    campuses: ["Polokwane"],
  },
  {
    id: "macaron-class-mokopane",
    title: "Macaron Class",
    category: "Pastry",
    description:
      "Discover the secrets to perfect French macarons from mixing and piping to baking and filling. You'll create beautiful handcrafted macarons to take home while learning tips for consistent results every time.",
    duration: "1 Day",
    price: 450,
    availableDates: ["2026-09-12"],
    maxParticipants: 30,
    instructor: "Chef Breyton, & Chef Potego",
    includes: ["All ingredients", "Recipe booklet"],
    emoji: "🫐",
    cardImage: "/macaron.jpeg",
    campuses: ["Mokopane"],
  },
  {
    id: "cooking-club-sep",
    title: "3rd Wednesday Cooking Club: Chicken & Mushroom Ravioli",
    category: "Fundamentals",
    description:
      "Join us every month for our Budget Cooking Club. Each month, you’ll learn a new recipe, pick up new cooking skills, and enjoy a fun evening with fellow food lovers. This month’s menu is Chicken & Mushroom Ravioli made from scratch. No time to cook? No problem. Simply place your order, collect your meal, and enjoy a freshly prepared homemade dinner without the effort.",
    duration: "Evening",
    price: 200,
    bookingChoices: [
      {
        id: "cook-with-class",
        label: "Cook with class",
        price: 275,
        maxParticipants: 18,
        timeLabel: "Starts at 17:30",
        note: "Hands-on cooking session",
      },
      {
        id: "takeaway",
        label: "Takeaway order",
        price: 200,
        maxParticipants: 50,
        timeLabel: "Collection between 18:00-20:00",
        note: "Order for collection",
      },
    ],
    availableDates: ["2026-09-16"],
    maxParticipants: 20,
    instructor: "Chef Kelly",
    includes: ["All ingredients", "Tasting portions", "Recipe card"],
    emoji: "🍝",
    cardImage: "/cook-club.jpeg",
    campuses: ["Polokwane", "Mokopane"],
  },
  {
    id: "cooking-club-oct",
    title: "3rd Wednesday Cooking Club: Chicken Parmesan & Goddess Salad",
    category: "Fundamentals",
    description:
      "Join us every month for our Budget Cooking Club. Each month, you'll learn a new recipe, pick up new cooking skills, and enjoy a fun evening with fellow food lovers. This month's menu is Chicken Parmesan & Goddess Salad. No time to cook? No problem. Simply place your order, collect your meal, and enjoy a freshly prepared homemade dinner without the effort.",
    duration: "Evening",
    price: 200,
    bookingChoices: [
      {
        id: "cook-with-class",
        label: "Cook with class",
        price: 275,
        maxParticipants: 18,
        timeLabel: "Starts at 17:30",
        note: "Hands-on cooking session",
      },
      {
        id: "takeaway",
        label: "Takeaway order",
        price: 200,
        maxParticipants: 50,
        timeLabel: "Collection between 18:00-20:00",
        note: "Order for collection",
      },
    ],
    availableDates: ["2026-10-21"],
    maxParticipants: 20,
    instructor: "Chef Kelly",
    includes: ["All ingredients", "Tasting portions", "Recipe card"],
    emoji: "🍗",
    cardImage: "/chicky-parm.jpeg",
    campuses: ["Mokopane"],
  },
  {
    id: "secret-supper",
    title: "The Secret Supper Society",
    category: "Dining & Wine",
    description:
      "An exclusive, intimate dining experience unlike any other. The menu is a secret — revealed only on the night. Limited seats ensure a personalised evening of fine food and great company.",
    duration: "Evening (3 hrs)",
    price: 650,
    availableDates: ["2026-09-18", "2026-10-16", "2026-11-27"],
    maxParticipants: 30,
    instructor: "Chef Kelly & Chef Breyton",
    includes: [
      "Multi-course surprise dinner",
      "Wine pairing",
      "Exclusive dining experience",
    ],
    emoji: "🕯️",
    cardImage: "/secret.jpeg",
    campuses: ["Polokwane"],
  },
  {
    id: "gourmet-cookies",
    title: "Gourmet Filled Cookies",
    category: "Baking",
    description:
      "Learn how to create bakery-style gourmet cookies using one versatile dough and four delicious flavour variations. You'll leave with 16 freshly baked cookies and the confidence to recreate them at home.",
    duration: "1 Day ",
    price: 550,
    availableDates: ["2026-11-07"],
    maxParticipants: 30,
    instructor: "Chef Breyton, Chef Kelly ",
    includes: [
      "All ingredients",
      "Chef's apron",
      "Recipe booklet",
      "Filled cookies to take home",
    ],
    emoji: "🍪",
    cardImage: "/cookie.jpeg",
    campuses: ["Polokwane"],
  },
  {
    id: "gourmet-cookies-mokopane",
    title: "Gourmet Filled Cookies",
    category: "Baking",
    description:
      "Learn how to create bakery-style gourmet cookies using one versatile dough and four delicious flavour variations. You'll leave with 16 freshly baked cookies and the confidence to recreate them at home.",
    duration: "1 Day ",
    price: 550,
    availableDates: ["2026-11-14"],
    maxParticipants: 30,
    instructor: "Chef Breyton, Chef Kelly ",
    includes: [
      "All ingredients",
      "Chef's apron",
      "Recipe booklet",
      "Filled cookies to take home",
    ],
    emoji: "🍪",
    cardImage: "/cookie.jpeg",
    campuses: ["Mokopane"],
  },
  {
    id: "potjie-competition",
    title: "Potjie Competition",
    category: "Events & Experiences",
    description:
      "Celebrate Heritage Day with the ultimate South African cooking tradition. Enter as a team, light the fire, and compete for the title of best potjie — judged by our professional chefs.",
    duration: "Full Day",
    price: 450,
    availableDates: ["2026-09-24"],
    maxParticipants: 60,
    instructor: "Chef Kelly & Chef Breyton",
    includes: [
      "Ingredients allowance",
      "Potjie pot & equipment",
      "Prize giving ceremony",
    ],
    emoji: "🏆",
    cardImage: "/potjie.jpeg",
    campuses: ["Polokwane"],
  },
  {
    id: "pastry-refresher-beginners",
    title: "Pastry Refresher – Beginners",
    category: "Pastry",
    description:
      "A comprehensive five-day beginner pastry programme. From choux and shortcrust to tarts and éclairs — build a solid pastry skill set from the ground up under expert guidance.",
    duration: "5 Days",
    price: 3800,
    availableDates: [],
    maxParticipants: 10,
    instructor: "Chef Breyton",
    includes: [
      "All ingredients",
      "Professional tools usage",
      "Recipe manual",
      "Daily lunch",
      "Certificate of completion",
    ],
    emoji: "🎓",
    cardImage: "/pastry-beg.png",
    campuses: ["Polokwane"],
  },

  // ── October 2026 ───────────────────────────────────────────────────────────
  {
    id: "sushi-class",
    title: "Sushi Class",
    category: "World Cuisine",
    description:
      "Discover the art of authentic sushi making in this fun and interactive hands-on class. Learn how to prepare sushi rice, roll a variety of sushi styles, and work with fresh ingredients while mastering techniques you can easily recreate in your own kitchen.",
    duration: "1 Day ",
    price: 950,
    availableDates: ["2026-10-03"],
    maxParticipants: 25,
    instructor: "Chef Kelly, Chef Kopano & Chef Potego",
    includes: [
      "All ingredients",
      "Chef's apron",
      "Recipe booklet",
      "Sushi lunch",
    ],
    emoji: "🍣",
    cardImage: "/sushi.jpeg",
    campuses: ["Polokwane"],
  },
  {
    id: "sushi-class-mokopane",
    title: "Sushi Class",
    category: "World Cuisine",
    description:
      "Discover the art of authentic sushi making in this fun and interactive hands-on class. Learn how to prepare sushi rice, roll a variety of sushi styles, and work with fresh ingredients while mastering techniques you can easily recreate in your own kitchen.",
    duration: "1 Day",
    price: 950,
    availableDates: ["2026-10-17"],
    maxParticipants: 25,
    instructor: "Chef Kelly, Chef Kopano & Chef Potego",
    includes: [
      "All ingredients",
      "Chef's apron",
      "Recipe booklet",
      "Sushi lunch",
    ],
    emoji: "🍣",
    cardImage: "/sushi.jpeg",
    campuses: ["Mokopane"],
  },
  {
    id: "school-holiday",
    title: "School Holiday Cooking Lessons",
    category: "Fundamentals",
    description:
      "A five-day school holiday programme designed exclusively for children aged 9–13. Kids will learn basic cooking techniques, kitchen safety, and create delicious dishes each day in a fun, supervised environment.",
    duration: "5 Days (08:00–13:00)",
    price: 2500,
    availableDates: ["2026-10-05"],
    maxParticipants: 20,
    instructor: "Chef Breyton, Chef Kopano & Chef Potego",
    includes: [
      "All ingredients",
      "Children's apron",
      "Recipe booklet",
      "Daily snack & lunch",
    ],
    emoji: "🎒",
    cardImage: "/holiday.jpeg",
    campuses: ["Polokwane"],
  },

  {
    id: "halloween-cooking",
    title: "Halloween Dress-Up Party & Cooking",
    category: "Events & Experiences",
    description:
      "Dust off your costume for the spookiest night of the culinary calendar! Dress up, cook themed dishes, and celebrate Halloween with fellow food lovers in a festive kitchen atmosphere.",
    duration: "Evening (4 hrs)",
    price: 550,
    availableDates: ["2026-10-31"],
    maxParticipants: 30,
    instructor: "Chef Kelly & Chef Breyton",
    includes: [
      "All ingredients",
      "Themed meal & dessert",
      "Costume competition prize",
    ],
    emoji: "🎃",
    cardImage: "/halloween.jpeg",
    campuses: ["Polokwane"],
  },

  // ── November 2026 ──────────────────────────────────────────────────────────
  {
    id: "cooking-club-nov",
    title: "3rd Wednesday Cooking Club: Thai Green Curry",
    category: "Fundamentals",
    description:
      "Join us every month for our Budget Cooking Club. Each month, you’ll learn a new recipe, pick up new cooking skills, and enjoy a fun evening with fellow food lovers. This month’s menu is Thai Green Curry. No time to cook? No problem. Simply place your order, collect your meal, and enjoy a freshly prepared homemade dinner without the effort.",
    duration: "Evening",
    price: 200,
    bookingChoices: [
      {
        id: "cook-with-class",
        label: "Cook with class",
        price: 275,
        maxParticipants: 18,
        timeLabel: "Starts at 17:30",
        note: "Hands-on cooking session",
      },
      {
        id: "takeaway",
        label: "Takeaway order",
        price: 200,
        maxParticipants: 50,
        timeLabel: "Collection between 18:00-20:00",
        note: "Order for collection",
      },
    ],
    availableDates: ["2026-11-18"],
    maxParticipants: 20,
    instructor: "Chef Kelly",
    includes: ["All ingredients", "Tasting portions", "Recipe card"],
    emoji: "🍛",
    cardImage: "/thai-green.jpeg",
    campuses: ["Polokwane", "Mokopane"],
  },
  {
    id: "christmas-cake",
    title: "Christmas Cake Lesson",
    category: "Baking",
    description:
      "Get ahead of the festive season with a professional Christmas cake lesson. Bake, mature, and decorate a traditional Christmas cake — ready to gift or take to the table in December.",
    duration: "1 Day (8 hrs)",
    price: 850,
    availableDates: ["2026-11-07"],
    maxParticipants: 14,
    instructor: "Chef Breyton & Chef Potego",
    includes: [
      "All ingredients",
      "Chef's apron",
      "Recipe booklet",
      "Christmas cake to take home",
    ],
    emoji: "🎄",
    cardImage: "/chrismas.jpeg",
    campuses: ["Polokwane"],
  },

  {
    id: "canvas-cakes",
    title: "Canvas Cakes",
    category: "Pastry",
    description:
      "Transform a simple cake into a work of art. This creative decorating class covers canvas-style cake design using buttercream, texture tools, and colour theory.",
    duration: "1 Day (8 hrs)",
    price: 950,
    availableDates: ["2026-11-21"],
    maxParticipants: 14,
    instructor: "Chef Breyton, Chef Kelly & Chef Kopano",
    includes: [
      "All ingredients",
      "Decorating toolkit",
      "Recipe booklet",
      "Decorated canvas cake to take home",
    ],
    emoji: "🎨",
    cardImage: "/cakes.jpeg",
    campuses: ["Polokwane"],
  },
  {
    id: "pastry-refresher-advanced",
    title: "Pastry Refresher – Advanced",
    category: "Pastry",
    description:
      "A five-day advanced pastry programme for those looking to elevate their existing skills. Cover entremets, mirror glazes, sugar work, and multi-component desserts.",
    duration: "5 Days",
    price: 4200,
    availableDates: [],
    maxParticipants: 10,
    instructor: "Chef Breyton",
    includes: [
      "All ingredients",
      "Professional tools usage",
      "Recipe manual",
      "Daily lunch",
      "Certificate of completion",
    ],
    emoji: "⭐",
    cardImage: "/pastry-adv.png",
    campuses: ["Polokwane"],
  },
  {
    id: "keabetswe-india-cookie-fundraiser",
    title: "Bites for Flights – Support Keabetswe's Journey",
    category: "Baking",
    description:
      "Keabetswe, a talented student from Limpopo Chefs Academy, has been selected to compete in the Young Chefs Olympiad in India.\n\nHelp us support her journey by purchasing a box of 6 gourmet cookies, each with a unique flavour (Biscoff, Nutella Choc-Chip, Cookies & Cream, Salted Caramel, Lemon Cheesecake, Smores) for R295.00, orders available at Mokopane and Polokwane Campus.\n\nEvery box purchased brings Keabetswe one step closer to representing South Africa on the international stage.\n\nA sweet treat for you, a big opportunity for her.",
    duration: "Cookie fundraiser",
    price: 295,
    bookingDeadline: "2026-12-02",
    isFundraiser: true,
    bookingUnit: {
      singular: "box",
      plural: "boxes",
    },
    availableDates: [],
    instructor: "Keabetswe",
    includes: [
      "Six different cookie flavours",
      "Collection from your selected campus",
      "All proceeds support Keabetswe's travel and accommodation in India",
    ],
    emoji: "🍪",
    cardImage: "/bites.png",
    campuses: ["Mokopane", "Polokwane"],
  },
  {
    id: "chef-for-a-day-2027-jan",
    title: "Chef for a Day",
    category: "Events & Experiences",
    description:
      "Ever wondered what it feels like to step into a chef’s kitchen? Roll up your sleeves and get cooking in this hands-on experience. Our chefs will guide you as you learn practical kitchen skills, pick up tips you can use at home and create something delicious. Curious beginners and keen home cooks are welcome.",
    duration: "1 Day",
    price: 350,
    availableDates: ["2027-01-30"],
    instructor: "Limpopo Chefs Academy Chefs",
    includes: [
      "Hands-on cooking experience",
      "Practical kitchen skills",
      "Chef guidance",
    ],
    emoji: "🍳",
    cardImage: "/2027 Jan Chef for a day Website Course header Image.png",
    campuses: ["Mokopane", "Polokwane"],
  },
  {
    id: "chef-for-a-day-2027-may",
    title: "Chef for a Day",
    category: "Events & Experiences",
    description:
      "Ever wondered what it feels like to step into a chef’s kitchen? Roll up your sleeves and get cooking in this hands-on experience. Our chefs will guide you as you learn practical kitchen skills, pick up tips you can use at home and create something delicious. Curious beginners and keen home cooks are welcome.",
    duration: "1 Day",
    price: 350,
    availableDates: ["2027-05-22"],
    instructor: "Limpopo Chefs Academy Chefs",
    includes: [
      "Hands-on cooking experience",
      "Practical kitchen skills",
      "Chef guidance",
    ],
    emoji: "🍳",
    cardImage: "/2027 Jan Chef for a day Website Course header Image.png",
    campuses: ["Mokopane", "Polokwane"],
  },
  {
    id: "introduction-to-baking-2027-jan",
    title: "Introduction to Baking",
    category: "Baking",
    description:
      "From your first batch of biscuits to piping the finishing touches on a cake, spend five days building your confidence in the kitchen. Designed for beginners and aspiring home bakers, this hands-on course covers kitchen equipment, safety and hygiene, accurate measuring and essential baking techniques. You’ll make cakes, cookies, biscuits, breads, scones and pastries, practice basic decorating and piping, and learn how to work out what a recipe costs to make.",
    duration: "5 Days (25–29 January)",
    price: 3500,
    availableDates: ["2027-01-25"],
    instructor: "Limpopo Chefs Academy Chefs",
    includes: [
      "Kitchen equipment, safety and hygiene",
      "Accurate measuring and essential baking techniques",
      "Cakes, cookies, biscuits, breads, scones and pastries",
      "Basic decorating, piping and recipe costing",
    ],
    emoji: "🧁",
    cardImage: "/2027 Jan Introduction to baking Website Course Image.png",
    campuses: ["Mokopane", "Polokwane"],
  },
  {
    id: "monthly-cooking-club-2027",
    title: "2027 Monthly Cooking Club: Around the World",
    category: "World Cuisine",
    description:
      "Explore the world, one dish at a time! Join our 2027 Cooking Club and discover flavours, techniques and cuisines from around the globe through 10 hands-on cooking classes. Book individual classes for R350 each as their dates are announced, or become a full Cooking Club member for R3,000 and enjoy access to all 10 classes, a saving of R500, an exclusive Cooking Club apron, a membership certificate and your own membership card. The full membership offer is available until 10 February 2027. The Italy class is scheduled for 17 February, Greece for 17 March, Thailand for 21 April, France for 19 May, India for 23 June, Mexico for 21 July, Germany for 18 August, Mozambique for 15 September, Portugal for 20 October and China for 17 November 2027. All classes start at 17:30.",
    duration: "10 monthly classes throughout 2027",
    price: 3000,
    bookingDeadline: "2027-02-10",
    bookingDeadlineLabel: "Full membership offer ends",
    availableDates: [],
    instructor: "Limpopo Chefs Academy Chefs",
    includes: [
      "Access to all 10 cooking classes",
      "R500 saving compared with booking each class individually",
      "Exclusive Cooking Club apron",
      "Cooking Club membership certificate",
      "Cooking Club membership card",
    ],
    emoji: "🍲",
    cardImage: "/2027 monthly short course all 10x Website Course Image.png",
    campuses: ["Mokopane", "Polokwane"],
  },
  {
    id: "intermediate-baking-2027-feb",
    title: "Intermediate Baking",
    category: "Baking",
    description:
      "Love to bake and ready to try something more challenging? Spend five hands-on days in the kitchen with us, building on the baking basics you already know. From freshly baked breads and golden quiches to choux pastries filled with silky crème pâtissière, there’s plenty to get excited about. You’ll also make biscuits, tarts and desserts, refine your cake techniques and learn new skills you can put to use in your own kitchen. Come bake with us. Book your spot today!",
    duration: "5 Days (15–19 February)",
    price: 4500,
    availableDates: ["2027-02-15"],
    instructor: "Limpopo Chefs Academy Chefs",
    includes: [
      "Breads and quiches",
      "Choux pastries and crème pâtissière",
      "Biscuits, tarts and desserts",
      "Refined cake techniques",
    ],
    emoji: "🥐",
    cardImage: "/2027 February intermediate baking Website Course Image.png",
    campuses: ["Mokopane", "Polokwane"],
  },
  {
    id: "cake-day-2027-feb",
    title: "Cake Day",
    category: "Baking",
    description:
      "Love cake? Come learn how to make one you’ll be proud to show off! In this hands-on class, you’ll discover what each ingredient does, bake a cake from scratch and learn how to give it a smooth, beautifully iced finish. Whether it’s your first bake or you’re ready to sharpen your icing skills, we’ll guide you step by step. Book your spot for Cake Day!",
    duration: "1 Day",
    price: 1800,
    availableDates: ["2027-02-20"],
    instructor: "Limpopo Chefs Academy Chefs",
    includes: [
      "Bake a cake from scratch",
      "Learn what each ingredient does",
      "Practice smooth icing techniques",
    ],
    emoji: "🎂",
    cardImage: "/2027 Feb Cake Day Website Course Image.png",
    campuses: ["Mokopane", "Polokwane"],
  },
  {
    id: "advanced-baking-2027-may",
    title: "Advanced Baking",
    category: "Baking",
    description:
      "Ready to take your baking skills further? Join Limpopo Chefs Academy for five days of hands-on baking, pastry and finishing techniques, designed for experienced bakers and aspiring professionals. Refine your macarons and ganache, make silky French buttercream and build your confidence with sourdough. You’ll also tackle advanced desserts and pastries, work with chocolate and fondant, and learn modern plating techniques to give your creations a professional finish. Book your spot and bring new techniques to your kitchen.",
    duration: "5 Days (25–29 May)",
    price: 5500,
    availableDates: ["2027-05-25"],
    instructor: "Limpopo Chefs Academy Chefs",
    includes: [
      "Macarons, ganache and French buttercream",
      "Sourdough, advanced desserts and pastries",
      "Chocolate, fondant and modern plating techniques",
    ],
    emoji: "🍰",
    cardImage: "/2027 Website Course Image Advanced Baking May.png",
    campuses: ["Mokopane", "Polokwane"],
  },
  {
    id: "junior-school-holiday-cooking-2027-mar",
    title: "3-Day Junior School Holiday Cooking Class",
    category: "Fundamentals",
    description:
      "Give your child three fun mornings at Limpopo Chefs Academy, where they’ll build confidence in the kitchen and make something they’re proud of. They’ll bake and decorate sugar cookies, make mini pizzas with dough from scratch, and roll their own sausage rolls. Don’t be surprised if they come home asking to make dinner! For ages 8–13. Join us 23–25 March, 08:00–12:00 each day. Book your child’s spot today.",
    duration: "3 Days (23–25 March)",
    price: 900,
    availableDates: ["2027-03-23"],
    instructor: "Limpopo Chefs Academy Chefs",
    includes: [
      "Bake and decorate sugar cookies",
      "Make mini pizzas with dough from scratch",
      "Roll sausage rolls",
    ],
    emoji: "👩‍🍳",
    cardImage:
      "/2027 cooking club holiday 3 days jnr Website Course Image (1).png",
    campuses: ["Mokopane", "Polokwane"],
  },
  {
    id: "senior-school-holiday-cooking-2027-mar",
    title: "3-Day Senior School Holiday Cooking Class",
    category: "Fundamentals",
    description:
      "Give your teen three fun afternoons at Limpopo Chefs Academy to build kitchen confidence and make dishes they’ll want to cook again at home. They’ll make gnocchi with Bolognese, build burgers from scratch (including the buns, patties and mayo) with shoestring fries, and finish the club by baking chocolate éclairs and apple blondies. For ages 14–18. Join us 23–25 March 2027, 14:00–18:00 each day. Book your teen’s spot today.",
    duration: "3 Days (23–25 March)",
    price: 1250,
    availableDates: ["2027-03-23"],
    instructor: "Limpopo Chefs Academy Chefs",
    includes: [
      "Make gnocchi with Bolognese",
      "Build burgers from scratch with shoestring fries",
      "Bake chocolate éclairs and apple blondies",
    ],
    emoji: "👨‍🍳",
    cardImage: "/2027 Holiday 3 day club SNR Website Course Image.png",
    campuses: ["Mokopane", "Polokwane"],
  },
  {
    id: "canvas-cake-paint-and-sip-2027-apr",
    title: "Canvas Cake Paint & Sip",
    category: "Events & Experiences",
    description:
      "Paint a cake while you sip a glass of wine or enjoy a cup of coffee! Join us at Limpopo Chefs Academy for a hands-on class where you’ll use a cake as your canvas and paint your own edible design. Bring a friend or come solo, get creative and leave with a cake that’s uniquely yours. Book your spot and make something deliciously different.",
    duration: "1 Day",
    price: 620,
    availableDates: ["2027-04-17"],
    instructor: "Limpopo Chefs Academy Chefs",
    includes: [
      "Hands-on edible cake painting class",
      "Glass of wine or cup of coffee",
    ],
    emoji: "🎨",
    cardImage: "/Canvas Cake Paint & Sip April 2027.png",
    campuses: ["Mokopane", "Polokwane"],
  },
  {
    id: "canvas-cake-paint-and-sip-2027-sep",
    title: "Canvas Cake Paint & Sip",
    category: "Events & Experiences",
    description:
      "Paint a cake while you sip a glass of wine or enjoy a cup of coffee! Join us at Limpopo Chefs Academy for a hands-on class where you’ll use a cake as your canvas and paint your own edible design. Bring a friend or come solo, get creative and leave with a cake that’s uniquely yours. Book your spot and make something deliciously different.",
    duration: "1 Day",
    price: 620,
    availableDates: ["2027-09-18"],
    instructor: "Limpopo Chefs Academy Chefs",
    includes: [
      "Hands-on edible cake painting class",
      "Glass of wine or cup of coffee",
    ],
    emoji: "🎨",
    cardImage: "/Canvas Cake Paint & Sip September.png",
    campuses: ["Mokopane", "Polokwane"],
  },
  {
    id: "longtable-dinner-2027-apr-polokwane",
    title: "Longtable Dinner – Polokwane",
    category: "Dining & Wine",
    description:
      "Take your seat at the long table on 3 April 2027 and join Limpopo Chefs Academy for an elegant five-course dinner in Polokwane. Settle in for an evening of beautifully presented dishes and good conversation. Bring someone special or gather a few friends and savour each course together. Reserve your seat at the table.",
    duration: "Five-course dinner",
    price: 750,
    availableDates: ["2027-04-03"],
    instructor: "Limpopo Chefs Academy Chefs",
    includes: ["Five-course dinner"],
    emoji: "🍽️",
    cardImage: "/2027 April Longtable dinner PLK website.png",
    campuses: ["Polokwane"],
  },
  {
    id: "longtable-dinner-2027-apr-mokopane",
    title: "Longtable Dinner – Mokopane",
    category: "Dining & Wine",
    description:
      "Take your seat at the long table on 10 April 2027 and join Limpopo Chefs Academy for an elegant five-course dinner in Mokopane. Settle in for an evening of beautifully presented dishes and good conversation. Bring someone special or gather a few friends and savour each course together. Reserve your seat at the table.",
    duration: "Five-course dinner",
    price: 750,
    availableDates: ["2027-04-10"],
    instructor: "Limpopo Chefs Academy Chefs",
    includes: ["Five-course dinner"],
    emoji: "🍽️",
    cardImage: "/2027 April Longtable dinner MKP website header.png",
    campuses: ["Mokopane"],
  },
  {
    id: "longtable-dinner-2027-sep-polokwane",
    title: "Longtable Dinner – Polokwane",
    category: "Dining & Wine",
    description:
      "Take your seat at the long table on 4 September 2027 and join Limpopo Chefs Academy for an elegant five-course dinner in Polokwane. Settle in for an evening of beautifully presented dishes and good conversation. Bring someone special or gather a few friends and savour each course together. Reserve your seat at the table.",
    duration: "Five-course dinner",
    price: 750,
    availableDates: ["2027-09-04"],
    instructor: "Limpopo Chefs Academy Chefs",
    includes: ["Five-course dinner"],
    emoji: "🍽️",
    cardImage: "/2027 April Longtable dinner PLK website.png",
    campuses: ["Polokwane"],
  },
  {
    id: "longtable-dinner-2027-sep-mokopane",
    title: "Longtable Dinner – Mokopane",
    category: "Dining & Wine",
    description:
      "Take your seat at the long table on 11 September 2027 and join Limpopo Chefs Academy for an elegant five-course dinner in Mokopane. Settle in for an evening of beautifully presented dishes and good conversation. Bring someone special or gather a few friends and savour each course together. Reserve your seat at the table.",
    duration: "Five-course dinner",
    price: 750,
    availableDates: ["2027-09-11"],
    instructor: "Limpopo Chefs Academy Chefs",
    includes: ["Five-course dinner"],
    emoji: "🍽️",
    cardImage: "/2027 April Longtable dinner MKP website header.png",
    campuses: ["Mokopane"],
  },
  {
    id: "monthly-cooking-club-2027-greece",
    title: "2027 Monthly Cooking Club: Greece – Moussaka",
    category: "World Cuisine",
    description:
      "Our next stop is Greece! Join Limpopo Chefs Academy for a hands-on cooking class and learn to make moussaka, a Greek favourite with layers of tender aubergine, rich meat sauce and creamy béchamel. Come hungry, roll up your sleeves and learn a comforting dish you’ll want to make again at home. Book your spot and cook your way to Greece!",
    duration: "Cooking class",
    price: 350,
    availableDates: ["2027-03-17"],
    instructor: "Limpopo Chefs Academy Chefs",
    includes: ["Hands-on moussaka cooking class"],
    emoji: "🍆",
    cardImage: "/Moussaka - Greece march around the world 2027.png",
    campuses: ["Mokopane", "Polokwane"],
  },
  {
    id: "monthly-cooking-club-2027-italy",
    title: "2027 Monthly Cooking Club: Italy – Gnocchi",
    category: "World Cuisine",
    description:
      "First stop, Italy! Join us at Limpopo Chefs Academy for a hands-on gnocchi class and learn to make soft, pillowy gnocchi from scratch. You’ll roll, cut and shape your own little dumplings before sitting down to enjoy what you’ve made. Bring a friend or come solo and share a little taste of Italy with us. Book your spot and let’s make gnocchi!",
    duration: "Cooking class",
    price: 350,
    priceConfirmed: true,
    availableDates: ["2027-02-17"],
    instructor: "Limpopo Chefs Academy Chefs",
    includes: ["Hands-on gnocchi cooking class"],
    emoji: "🍝",
    cardImage: "/Gnocchi - Italy Feb 2027 website header.png",
    campuses: ["Mokopane", "Polokwane"],
  },
  {
    id: "monthly-cooking-club-2027-thailand",
    title: "2027 Monthly Cooking Club: Thailand – Chicken Satay",
    category: "World Cuisine",
    description:
      "Next stop, Thailand! Join us at Limpopo Chefs Academy for a hands-on cooking class where you’ll make flavour-packed chicken satay and crispy spring rolls. Bring a friend or come solo and enjoy a taste of Thailand with fellow food lovers. Book your spot and come cook with us!",
    duration: "Cooking class",
    price: 350,
    availableDates: ["2027-04-21"],
    instructor: "Limpopo Chefs Academy Chefs",
    includes: ["Hands-on chicken satay and spring roll cooking class"],
    emoji: "🍢",
    cardImage: "/Chicken Satay - Thailand April 2027.png",
    campuses: ["Mokopane", "Polokwane"],
  },
  {
    id: "mothers-day-cupcake-bouquet-2027-may",
    title: "Mother’s Day Cupcake Bouquet Workshop",
    category: "Baking",
    description:
      "Make Mom a bouquet she can eat! Join Limpopo Chefs Academy on 8 May 2027 for a hands-on workshop where you’ll pipe buttercream flowers and arrange your cupcakes into a beautiful bouquet. Bring Mom along for a sweet outing together, or come on your own and surprise her with a handmade Mother’s Day gift. Book your spot and make something sweet for Mom!",
    duration: "1 Day",
    price: 500,
    availableDates: ["2027-05-08"],
    instructor: "Limpopo Chefs Academy Chefs",
    includes: [
      "Pipe buttercream flowers",
      "Arrange cupcakes into a bouquet",
    ],
    emoji: "🧁",
    cardImage: "/2027 Mothersday cupcake bouquet May Website Course Image.png",
    campuses: ["Mokopane", "Polokwane"],
  },
  {
    id: "food-photography-2027-jun",
    title: "Food Photography Class",
    category: "Events & Experiences",
    description:
      "Make your food look as good as it tastes! Join Limpopo Chefs Academy for a fun, one-day class and learn how to use natural light, find your best angles and style a plate for mouth-watering photos. Bring your phone and get ready to shoot! Book your spot today.",
    duration: "1 Day",
    price: 0,
    priceConfirmed: false,
    availableDates: ["2027-06-12"],
    instructor: "Limpopo Chefs Academy Chefs",
    includes: [
      "Using natural light and finding your best angles",
      "Styling food for photos",
    ],
    emoji: "📸",
    cardImage: "/2027 1 Day Food Photography class June.png",
    campuses: ["Mokopane", "Polokwane"],
  },
  {
    id: "fathers-day-beef-wellington-2027-jun",
    title: "Father’s Day Beef Wellington Workshop",
    category: "Events & Experiences",
    description:
      "Surprise Dad with a homemade Beef Wellington this Father’s Day! Join Limpopo Chefs Academy on Saturday, 19 June 2027 for a hands-on workshop where you’ll prepare and assemble your own Wellington. Take it home and bake it on Father’s Day, Sunday, 20 June, then slice through that golden, flaky pastry and share it with the people you love. Book your spot and make Dad’s Sunday lunch extra special.",
    duration: "1 Day",
    price: 1500,
    availableDates: ["2027-06-19"],
    instructor: "Limpopo Chefs Academy Chefs",
    includes: ["Prepare and assemble a Beef Wellington to bake at home"],
    emoji: "🥩",
    cardImage: "/2027 fathersday beef wellington Website Course Image.png",
    campuses: ["Mokopane", "Polokwane"],
  },
  {
    id: "monthly-cooking-club-2027-india",
    title: "2027 Monthly Cooking Club: India – Butter Chicken",
    category: "World Cuisine",
    description:
      "Our next stop is India! Join us at Limpopo Chefs Academy for a hands-on cooking class where you’ll make creamy butter chicken and soft, garlicky naan to scoop up every last bit of that rich, spiced sauce. Bring a friend or come solo and share a delicious evening in the kitchen. Book your spot and cook with us!",
    duration: "Cooking class",
    price: 350,
    availableDates: ["2027-06-23"],
    instructor: "Limpopo Chefs Academy Chefs",
    includes: ["Hands-on butter chicken and garlic naan cooking class"],
    emoji: "🍛",
    cardImage: "/Butter Chicken - India june.png",
    campuses: ["Mokopane", "Polokwane"],
  },
  {
    id: "monthly-cooking-club-2027-france",
    title: "2027 Monthly Cooking Club: France – Coq au Vin",
    category: "World Cuisine",
    description:
      "Step into a French bistro for the day at Limpopo Chefs Academy! Discover the secrets behind Coq au Vin, a comforting French classic with tender chicken, earthy mushrooms and a rich red wine sauce. Cook alongside our chef as you explore what gives this dish its deep flavour and see how it all comes together. Book your spot and join us for a taste of France!",
    duration: "Cooking class",
    price: 350,
    availableDates: ["2027-05-19"],
    instructor: "Limpopo Chefs Academy Chefs",
    includes: ["Hands-on Coq au Vin cooking class"],
    emoji: "🍷",
    cardImage: "/Coq Au Vin - French 2027 May.png",
    campuses: ["Mokopane", "Polokwane"],
  },
  {
    id: "junior-healthy-holiday-cooking-2027-jul",
    title: "5-Day Junior Healthy Food Cooking Club",
    category: "Fundamentals",
    description:
      "Give your child a school holiday filled with flavour, fun and discovery! Join Limpopo Chefs Academy for an exciting 5-day Healthy Food Cooking Club, specially designed for junior chefs aged 8–13. From delicious banana bread and refreshing smoothies to colourful spring rolls and tasty breakfast favourites, your little chef will discover just how fun healthy eating can be while building confidence, creativity and valuable kitchen skills. Let them make new friends, explore new flavours and create delicious memories these holidays! Join us 5–9 July 2027, 08:00–12:00 each day. Book your little chef’s spot today!",
    duration: "5 Days (5–9 July)",
    price: 2250,
    availableDates: ["2027-07-05"],
    instructor: "Limpopo Chefs Academy Chefs",
    includes: [
      "Banana bread and refreshing smoothies",
      "Colourful spring rolls",
      "Tasty breakfast favourites",
      "Healthy eating and practical kitchen skills",
    ],
    emoji: "🥗",
    cardImage:
      "/2027 July healthy holiday cooking club JNR Website Course Image .png",
    campuses: ["Mokopane", "Polokwane"],
  },
  {
    id: "senior-healthy-holiday-cooking-2027-jul",
    title: "5-Day Senior Healthy Food Cooking Club",
    category: "Fundamentals",
    description:
      "Give your teen a school holiday filled with creativity, delicious discoveries and valuable life skills! Limpopo Chefs Academy’s 5-day Healthy Food Cooking Club is specially designed for aspiring young chefs aged 14–18. From freshly baked seeded bread and homemade chicken noodle soup to steamed dumplings and handmade ravioli, they’ll explore exciting flavours, develop practical cooking skills and discover how delicious healthy eating can be. Inspire their independence, build their confidence and ignite a passion for cooking that will last a lifetime! Join us 5–9 July 2027, 14:00–18:00 each day. Book your young chef’s culinary adventure today!",
    duration: "5 Days (5–9 July)",
    price: 2500,
    availableDates: ["2027-07-05"],
    instructor: "Limpopo Chefs Academy Chefs",
    includes: [
      "Seeded bread and chicken noodle soup",
      "Steamed dumplings and handmade ravioli",
      "Healthy eating and practical cooking skills",
    ],
    emoji: "🍲",
    cardImage:
      "/2027 July healthy cooking club snr Website Course Image .png",
    campuses: ["Mokopane", "Polokwane"],
  },
  {
    id: "monthly-cooking-club-2027-mexico",
    title: "2027 Monthly Cooking Club: Mexico – Soft-Shell Tacos",
    category: "World Cuisine",
    description:
      "Get ready for a fiesta of flavours! Join Limpopo Chefs Academy as we take your taste buds on a journey to Mexico, where you’ll discover the art of creating delicious soft-shell tacos packed with vibrant flavours and mouth-watering fillings. Bring a friend, unleash your inner chef and enjoy a fun-filled culinary experience bursting with Mexican flair. Book your spot and let the fiesta begin!",
    duration: "Cooking class",
    price: 350,
    availableDates: ["2027-07-21"],
    instructor: "Limpopo Chefs Academy Chefs",
    includes: ["Hands-on soft-shell taco cooking class"],
    emoji: "🌮",
    cardImage: "/Soft Shell Tacos - Mexico 2027 july.png",
    campuses: ["Mokopane", "Polokwane"],
  },
  {
    id: "barista-croissants-2027-jul-polokwane",
    title: "Barista & Croissant Class – Polokwane",
    category: "Baking",
    description:
      "Nothing beats the aroma of freshly brewed coffee and buttery, golden croissants! Join Limpopo Chefs Academy in Polokwane for an exciting one-day Barista & Croissant Class, where you’ll discover the art of coffee making and the secrets behind delicious, flaky croissants. Whether you’re a coffee lover, a passionate foodie or simply looking for a fun new experience, this is the perfect way to spend your day. Come sip, bake, learn and indulge – book your spot today!",
    duration: "1 Day",
    price: 950,
    availableDates: ["2027-07-17"],
    instructor: "Limpopo Chefs Academy Chefs",
    includes: ["Coffee making and croissant techniques"],
    emoji: "☕",
    cardImage:
      "/2027 1 day barista & croissant july PLK Website Course Image .png",
    campuses: ["Polokwane"],
  },
  {
    id: "barista-croissants-2027-jul-mokopane",
    title: "Barista & Croissant Class – Mokopane",
    category: "Baking",
    description:
      "Nothing beats the aroma of freshly brewed coffee and buttery, golden croissants! Join Limpopo Chefs Academy in Mokopane for an exciting one-day Barista & Croissant Class, where you’ll discover the art of coffee making and the secrets behind delicious, flaky croissants. Whether you’re a coffee lover, a passionate foodie or simply looking for a fun new experience, this is the perfect way to spend your day. Come sip, bake, learn and indulge – book your spot today!",
    duration: "1 Day",
    price: 950,
    availableDates: ["2027-07-24"],
    instructor: "Limpopo Chefs Academy Chefs",
    includes: ["Coffee making and croissant techniques"],
    emoji: "☕",
    cardImage:
      "/2027 July 1 day barista & croissant MKP Website Course Image .png",
    campuses: ["Mokopane"],
  },
  {
    id: "entrepreneurial-baking-2027-aug",
    title: "4-Week Entrepreneurial Baking Course",
    category: "Baking",
    description:
      "Turn Your Passion for Baking into a Business! Dreaming of turning your love for baking into a profitable venture? Join Limpopo Chefs Academy for an exciting 4-week Entrepreneurial Baking Course, where creativity meets business potential. Develop your baking skills, build your confidence and take the first step towards becoming a baking entrepreneur. Choose the campus where you would like to attend your baking course. Your baking journey starts here – book your spot today and turn your passion into possibility!",
    duration: "4 Weeks (2–27 August)",
    price: 12000,
    availableDates: ["2027-08-02"],
    instructor: "Limpopo Chefs Academy Chefs",
    includes: [
      "Four weeks of entrepreneurial baking training",
      "Develop baking skills and business confidence",
    ],
    emoji: "🥐",
    cardImage:
      "/2027 4 week entrepreneurial baking Website Course Image .png",
    campuses: ["Mokopane", "Polokwane"],
  },
  {
    id: "monthly-cooking-club-2027-germany",
    title: "2027 Monthly Cooking Club: Germany – Schnitzel",
    category: "World Cuisine",
    description:
      "Next stop, Germany! Join Limpopo Chefs Academy for a delicious culinary adventure as we explore the art of making golden, crispy schnitzel. Discover traditional flavours, learn exciting cooking techniques and enjoy a fun, hands-on experience filled with good food and great company. Bring your appetite, grab your apron and book your spot for a taste of Germany!",
    duration: "Cooking class",
    price: 350,
    availableDates: ["2027-08-18"],
    instructor: "Limpopo Chefs Academy Chefs",
    includes: ["Hands-on schnitzel cooking class"],
    emoji: "🍽️",
    cardImage: "/Schnitzel - Germany august 2027 around the world.png",
    campuses: ["Mokopane", "Polokwane"],
  },
  {
    id: "sourdough-course-2027-aug",
    title: "2-Day Sourdough Course",
    category: "Baking",
    description:
      "There’s nothing quite like the smell of freshly baked sourdough! Join Limpopo Chefs Academy for an exciting two-day baking experience and discover the art of creating beautifully golden, crusty sourdough bread from scratch. Build your confidence, develop new baking skills and fall in love with the magic of sourdough. Book your spot and let the good dough rise!",
    duration: "2 Days (28–29 August)",
    price: 1100,
    availableDates: ["2027-08-28"],
    instructor: "Limpopo Chefs Academy Chefs",
    includes: [
      "Make golden, crusty sourdough bread from scratch",
      "Build confidence and develop baking skills",
    ],
    emoji: "🍞",
    cardImage: "/2027 2 day sourdough course Aug Website Course Image .png",
    campuses: ["Mokopane", "Polokwane"],
  },
  {
    id: "monthly-cooking-club-2027-mozambique",
    title: "2027 Monthly Cooking Club: Mozambique – Peri-Peri Chicken",
    category: "World Cuisine",
    description:
      "Turn up the heat and discover the vibrant flavours of Mozambique at Limpopo Chefs Academy! Join us for an exciting culinary adventure as we explore the secrets behind juicy, fiery peri-peri chicken paired with delicious savoury rice. Come hungry, get creative and enjoy a cooking experience filled with bold flavours, fun and a taste of coastal Africa. Book your spot and let the adventure begin!",
    duration: "Cooking class",
    price: 350,
    availableDates: ["2027-09-15"],
    instructor: "Limpopo Chefs Academy Chefs",
    includes: ["Hands-on peri-peri chicken and savoury rice cooking class"],
    emoji: "🍗",
    cardImage: "/peri - peri chick - Mozambique Sep 2027.png",
    campuses: ["Mokopane", "Polokwane"],
  },
  {
    id: "cheesecake-night-2027-oct",
    title: "Cheesecake Night",
    category: "Baking",
    description:
      "Join us at Limpopo Chefs Academy for a delicious evening of baking, creativity and double the indulgence! Learn how to make a rich, creamy 7-inch baked cheesecake with irresistible homemade salted caramel, as well as a deliciously smooth no-bake fridge cheesecake, all from scratch. Best of all, your 7-inch baking tin is included for you to take home and recreate the magic in your own kitchen. Two cheesecakes, one unforgettable experience – book your spot today!",
    duration: "Evening",
    price: 1600,
    availableDates: ["2027-10-02"],
    instructor: "Limpopo Chefs Academy Chefs",
    includes: [
      "Make a 7-inch baked cheesecake with homemade salted caramel",
      "Make a no-bake fridge cheesecake from scratch",
      "Take home a 7-inch baking tin",
    ],
    emoji: "🍰",
    cardImage: "/2027 cheesecake night oct Website Course Image .png",
    campuses: ["Mokopane", "Polokwane"],
  },
  {
    id: "monthly-cooking-club-2027-portugal",
    title: "2027 Monthly Cooking Club: Portugal – Pastéis de Nata",
    category: "World Cuisine",
    description:
      "Next stop, Portugal! Indulge in the irresistible flavours of traditional Portuguese custard tarts (Pastéis de Nata), with their golden, flaky pastry and deliciously creamy custard filling. Join us at Limpopo Chefs Academy for a fun, hands-on baking experience as you discover the secrets behind this iconic Portuguese treat. Whether you’re a passionate baker or simply looking for a sweet adventure, this class is for you! Book your spot and enjoy a little taste of Portugal!",
    duration: "Cooking class",
    price: 350,
    availableDates: ["2027-10-20"],
    instructor: "Limpopo Chefs Academy Chefs",
    includes: ["Hands-on Portuguese custard tart baking class"],
    emoji: "🥧",
    cardImage: "/custard tarts - portugal OCT 2027.png",
    campuses: ["Mokopane", "Polokwane"],
  },
  {
    id: "gourmet-filled-cookies-2027-oct",
    title: "Gourmet Filled Cookie Course",
    category: "Baking",
    description:
      "Get ready to bake, fill and indulge at Limpopo Chefs Academy’s Gourmet Filled Cookie Course! Discover the secrets to creating irresistible, bakery-style cookies with deliciously gooey centres and decadent fillings. Whether you’re a baking enthusiast or simply have a sweet tooth, this hands-on experience is the perfect treat. Book your spot and turn ordinary cookies into extraordinary creations!",
    duration: "1 Day",
    price: 590,
    availableDates: ["2027-10-30"],
    instructor: "Limpopo Chefs Academy Chefs",
    includes: [
      "Bake bakery-style gourmet cookies",
      "Create gooey centres and decadent fillings",
    ],
    emoji: "🍪",
    cardImage: "/2027 gourmet cookies oct Website Course Image .png",
    campuses: ["Mokopane", "Polokwane"],
  },
  {
    id: "monthly-cooking-club-2027-china",
    title: "2027 Monthly Cooking Club: China – Sweet and Sour Chicken",
    category: "World Cuisine",
    description:
      "Next stop, China! Discover the perfect balance of sweet, tangy and savoury flavours as you learn to create delicious Sweet and Sour Chicken. Join us at Limpopo Chefs Academy for a fun, hands-on cooking experience filled with bold flavours, new skills and great company. Book your spot and let your taste buds travel to China!",
    duration: "Cooking class",
    price: 350,
    availableDates: ["2027-11-17"],
    instructor: "Limpopo Chefs Academy Chefs",
    includes: ["Hands-on sweet and sour chicken cooking class"],
    emoji: "🥡",
    cardImage: "/Sweet & Sour Chick - China November 2027 .png",
    campuses: ["Mokopane", "Polokwane"],
  },
];

export function formatPrice(amount: number): string {
  const numericAmount = Number(amount);
  if (!Number.isFinite(numericAmount)) {
    return "TBC";
  }

  return `R ${numericAmount.toLocaleString("en-ZA")}`;
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("en-ZA", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
