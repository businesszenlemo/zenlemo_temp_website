/**
 * All site copy and imagery lives here, so text can be changed without
 * touching components.
 */

// Unsplash helper: photo id + requested width.
const photo = (id, w) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`

export const IMG = {
  owner: w => photo("1556740738-b6a63e27c4df", w),
  cafe: w => photo("1517248135467-4c7edcad34c4", w),
  food: w => photo("1504674900247-0877df9cc836", w),
  store: w => photo("1441986300917-64674bd600d8", w),
  salon: w => photo("1560066984-138dadb4c035", w),
  coffee: w => photo("1495474472287-4d71bcdd2085", w),
  team: w => photo("1522071820081-009f0129c71c", w),
  workspace: w => photo("1556157382-97eda2d62296", w),
  campaign: w => photo("1556761175-5973dc0f32e7", w),
  clinic: w => photo("1576091160399-112ba8d25d1d", w),
  professional: w => photo("1573496359142-b8d87734a5a2", w),
  education: w => photo("1523240795612-9a054b0db644", w),
}

export const NAV = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Packages", href: "#packages" },
  { label: "FAQ", href: "#faq" },
]

export const HERO = {
  title: "Your Business Deserves to Be Seen.",
  lead:
    "From professional websites to social media marketing, we help small businesses, startups and growing brands build their digital presence, all under one roof.",
  offers: [
    "Business websites",
    "Social media marketing",
    "Posters and banners",
    "Organic visibility",
    "Meta ads support",
    "Affordable packages",
  ],
}

export const STRIP = ["Your Business. Better Online.", "Digital Growth, Made Simpler."]

export const ABOUT = {
  heading: "Good businesses deserve a good digital presence.",
  body:
    "Many owners have excellent products and services, but no time, team or big agency budget to show them online. Zenlemo is your digital growth partner: one team to build your website, manage your social media, design your promotions and help more customers find you.",
  cta: "Tell us about your business",
  image: IMG.workspace(800),
  alt: "Independent professional in his workspace",
}

export const SERVICES = [
  {
    id: "web",
    title: "Website design and development",
    quote:
      "Your business deserves more than a social media profile. Give it a professional website of its own.",
    items: [
      "Static HTML websites",
      "Business websites",
      "Company profile websites",
      "Multi-page websites",
      "Landing pages",
      "Portfolio websites",
      "Restaurant and cafe websites",
      "Service business websites",
      "Mobile-friendly design",
      "Layout and UI design",
      "Contact and enquiry forms",
      "WhatsApp integration",
      "Basic on-page SEO",
      "Content presentation",
      "Deployment assistance",
    ],
    cta: "Get your website today",
    visual: {
      kind: "devices",
      devices: [
        {
          type: "laptop",
          brand: "The Corner Table",
          caption: "A table is waiting for you",
          image: IMG.cafe(700),
          alt: "The Corner Table website concept",
        },
        {
          type: "tablet",
          brand: "Thread & Co.",
          caption: "New season, in store",
          image: IMG.store(700),
          alt: "Thread & Co. website concept",
        },
        {
          type: "phone",
          brand: "Glow Studio",
          caption: "Book your visit",
          image: IMG.salon(700),
          alt: "Glow Studio website concept",
        },
      ],
    },
  },
  {
    id: "social",
    title: "Social media marketing",
    quote: "Your brand should be remembered, not just seen once.",
    items: [
      "Instagram marketing",
      "Facebook marketing",
      "Monthly content planning",
      "Social media calendar",
      "Regular posts",
      "Captions and hashtags",
      "Promotional content",
      "Product and service posts",
      "Festival creatives",
      "Offer announcements",
      "Business updates",
      "Reels planning",
      "Publishing and scheduling",
      "Account management as per package",
      "Monthly performance report",
    ],
    cta: "Plan my social media",
    visual: {
      kind: "grid",
      cells: [
        { type: "image", src: IMG.food(300), alt: "Food post" },
        { type: "post", tone: "t", title: "Weekend special", sub: "Order on WhatsApp" },
        { type: "image", src: IMG.coffee(300), alt: "Coffee post" },
        { type: "post", tone: "p", title: "Meet the maker", sub: "Our story" },
        { type: "image", src: IMG.store(300), alt: "Store post" },
        { type: "post", tone: "y", title: "Now open", sub: "Come say hello" },
        { type: "image", src: IMG.salon(300), alt: "Salon post" },
        { type: "post", tone: "k", title: "3 tips", sub: "Save this post" },
        { type: "image", src: IMG.owner(300), alt: "Customer paying at a shop" },
      ],
    },
  },
  {
    id: "design",
    title: "Posters, banners and creatives",
    quote: "Every post is an opportunity to make your brand stand out.",
    items: [
      "Promotional posters",
      "Digital banners",
      "Festival greetings",
      "Product advertisements",
      "Business announcements",
      "Social media creatives",
      "Event banners",
      "Offer creatives",
      "Product launches",
      "Restaurant menus",
      "Business graphics",
      "Campaign materials",
    ],
    cta: "Request a design",
    visual: {
      kind: "grid",
      cells: [
        { type: "post", tone: "y tall", title: "Festive offers are here", sub: "Sample greeting" },
        { type: "post", tone: "k tall", title: "Menu: chai, snacks, thali", sub: "Sample menu" },
        { type: "post", tone: "p tall", title: "Launching Friday", sub: "Sample launch" },
      ],
    },
  },
  {
    id: "organic",
    title: "Organic social media growth",
    quote: "Genuine visibility, built through consistency and real engagement.",
    items: [
      "Organic content strategy",
      "Content consistency",
      "Profile optimisation",
      "Audience engagement",
      "Hashtag and keyword research",
      "Community building",
      "Reels recommendations",
      "Monthly content analysis",
    ],
    cta: "Let's grow your business",
    visual: {
      kind: "figure",
      src: IMG.team(800),
      alt: "Team planning content together",
      caption: "No fake followers, bought views or guaranteed growth numbers.",
    },
  },
  {
    id: "ads",
    title: "Meta ads management",
    quote: "Reach the people near you, and beyond, on Facebook and Instagram.",
    items: [
      "Meta Ads Manager",
      "Campaign planning",
      "Audience research",
      "Campaign setup",
      "Ad creative coordination",
      "Audience targeting",
      "Budget planning",
      "Performance monitoring",
      "Optimisation",
      "Reporting",
    ],
    cta: "Discuss an ad campaign",
    visual: {
      kind: "figure",
      src: IMG.campaign(800),
      alt: "Business team reviewing a campaign",
      caption:
        "Ad spend is paid to Meta separately from our management fee, unless your package says otherwise.",
    },
  },
]

export const WORK = [
  { title: "Cafe website", sub: "Website design. Creative concept", src: IMG.cafe(800) },
  {
    title: "Seven days of flavour",
    sub: "Social media campaigns. Creative concept",
    src: IMG.food(800),
  },
  { title: "The season edit", sub: "Promotional posters. Creative concept", src: IMG.store(800) },
  {
    title: "Morning Ritual identity",
    sub: "Business branding. Creative concept",
    src: IMG.coffee(800),
  },
  { title: "Your glow hour", sub: "Advertising creatives. Creative concept", src: IMG.salon(800) },
  { title: "Shop your street", sub: "Marketing campaigns. Creative concept", src: IMG.owner(800) },
]

export const AUDIENCES = [
  { label: "Local retail stores", src: IMG.store(500) },
  { label: "Restaurants and cafes", src: IMG.cafe(500) },
  { label: "Food businesses", src: IMG.food(500) },
  { label: "Clinics", src: IMG.clinic(500) },
  { label: "Startups", src: IMG.team(500) },
  { label: "Educational businesses", src: IMG.education(500) },
  { label: "Beauty and lifestyle", src: IMG.salon(500) },
  { label: "Independent professionals", src: IMG.professional(500) },
]

export const PACKAGES = [
  {
    name: "Website Launch",
    tagline: "For startups and local businesses that need a professional website.",
    price: "Get a Custom Quote",
    best: false,
    items: [
      "Custom static business website",
      "Agreed pages and sections",
      "Mobile-responsive design",
      "Business introduction and About section",
      "Services and products presentation",
      "Contact page",
      "WhatsApp enquiry button",
      "Social media links",
      "Basic SEO structure",
      "Launch assistance",
    ],
    note: "Domain and hosting are charged separately unless included in your proposal.",
  },
  {
    name: "Business Growth 360",
    tagline: "Website, social media and ads support from one partner.",
    price: "Get a Custom Quote",
    best: true,
    badge: "Most complete",
    items: [
      "Professional business website",
      "Social media marketing",
      "Monthly content planning",
      "Regular posters and banners",
      "Instagram and Facebook management",
      "Captions and hashtags",
      "Organic growth strategy",
      "Meta Ads campaign support",
      "Monthly performance report",
      "Ongoing creative and marketing support",
    ],
    note: "Meta ad spend, domain and hosting are separate unless stated.",
  },
  {
    name: "Social Presence",
    tagline: "For businesses that want consistent social media.",
    price: "Get a Custom Quote",
    best: false,
    items: [
      "Instagram and Facebook support",
      "Monthly content calendar",
      "[X] post designs per month",
      "[X] promotional banners",
      "Festival creatives",
      "Captions and hashtag strategy",
      "Reels content planning",
      "Publishing support",
      "Profile optimisation",
      "Monthly performance overview",
    ],
    note: "Post and design quantities are agreed in your proposal.",
  },
]

export const EXTRAS = [
  "Single promotional poster",
  "Social media banner",
  "Event creatives",
  "Landing page",
  "Website redesign",
  "Festival creative package",
  "Meta Ads campaign support",
  "Extra social media content",
]

export const WHY = [
  "Affordable digital solutions",
  "Website and marketing together",
  "Personalised packages",
  "Creative, modern designs",
  "Consistent content support",
  "Small-business friendly",
  "Transparent deliverables",
  "Dedicated communication",
  "Flexible service options",
]

export const STEPS = [
  {
    title: "Tell us about your business",
    body: "We learn your customers, needs and goals.",
  },
  {
    title: "Choose your package",
    body: "We recommend a website, social media or complete plan.",
  },
  { title: "Design and create", body: "We build your website, content and creatives." },
  {
    title: "Launch and grow",
    body: "We publish, run the agreed activities and review progress.",
  },
]

export const FAQS = [
  {
    q: "Can you create a website for my small business?",
    a: "Yes. We design websites for shops, cafes, clinics, startups, professionals and more.",
  },
  {
    q: "Do you provide complete social media management?",
    a: "Yes, covering planning, design, captions and publishing support. The exact scope depends on your package.",
  },
  {
    q: "Can I purchase only creative designing services?",
    a: "Yes. You can order a single poster, a banner or a set of creatives.",
  },
  {
    q: "Do you offer monthly packages?",
    a: "Yes. Social Presence and Business Growth 360 can be planned monthly.",
  },
  { q: "Can you manage Instagram and Facebook?", a: "Yes, both are supported." },
  {
    q: "Are Meta advertising charges included?",
    a: "No. Ad spend paid to Meta is separate from our management fee unless your package says otherwise.",
  },
  {
    q: "Can I get a personalised package?",
    a: "Yes. Tell us what you need and we will prepare a quote.",
  },
  {
    q: "How long does website development take?",
    a: "It depends on the pages and how soon content is ready. Your proposal will state the timeline.",
  },
  { q: "Can I upgrade my package later?", a: "Yes, talk to us and we will revise your plan." },
  {
    q: "Do you provide website maintenance?",
    a: "Maintenance can be discussed and quoted separately.",
  },
]

export const CATEGORIES = [
  "Retail store",
  "Restaurant or cafe",
  "Food business",
  "Clinic",
  "Startup",
  "Education",
  "Beauty and lifestyle",
  "Professional",
  "Hospitality",
  "Other",
]

export const BUDGETS = [
  "Not sure yet",
  "Under \u20B95,000",
  "\u20B95,000 to \u20B915,000",
  "\u20B915,000 to \u20B930,000",
  "Above \u20B930,000",
]

export const SERVICE_CHOICES = [
  "Website",
  "Social media",
  "Posters and banners",
  "Organic growth",
  "Meta ads",
  "Complete 360",
  "Not sure yet",
  "Website Launch",
  "Business Growth 360",
  "Social Presence",
  "Single promotional poster",
  "Social media banner",
  "Event creatives",
  "Landing page",
  "Website redesign",
  "Festival creative package",
  "Extra social media content",
]
