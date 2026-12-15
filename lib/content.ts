/**
 * ============================================================================
 * SITE CONTENT — edit this file to change almost anything you can read on
 * the site: wording, contact details, portfolio items, and the commission
 * form's copy and required fields.
 *
 * This is the ONE file to open for day-to-day changes. Saving a change here
 * (and deploying) is the whole update — nothing else needs to change for a
 * text or price edit. Images referenced below live in /public/images/.
 * ============================================================================
 */

export const site = {
  name: "Sundog Stained Glass",
  tagline: "Leaded stained glass windows, hand-made in Bristol for your home.",
  bio: "Hi, I'm Jamie from Sundog Stained Glass, based in Brislington. I design and build stained glass panels by hand, specialising in traditional Victorian, Edwardian, and contemporary styles, using traditional leaded techniques. I work across Bristol and the South West, creating door and window panels built to match your home's original character - letting coloured light shine through. Get in touch to discuss a commission.",

  // Hero image, top right of the homepage. Leave as `null` to show the
  // generated glass artwork (like the prototype); to use a real photo
  // instead, drop the file in /public/images/ and set e.g. "/images/hero.jpg".
  heroImage: "/images/hero.jpg" as string | null,
  heroCaption: "A victorian style door panel, held up to catch the light.",

  galleryIntro:
    "A images of the build process - most panels take two to four weeks from first sketch to fitting.",

  portfolioBlurb: "Finished panels with rough pricing, so you’ve a sense of scale before we speak.",
  orderBlurb: "Tell me about your window and I’ll come back with an estimate - no need to know every detail yet.",

  contactIntro: "Based in Bristol, working on doors and windows across the South West. Whatsapp or Email is preferred.",
  email: "jamie.webb182@gmail.com",
  phone: "07752373965",
  // The message that's already typed in when someone taps "WhatsApp me".
  whatsappMessage: "Hi Jamie, I'd like to ask about a stained glass panel.",
  location: "Brislington, Bristol, UK",
  instagram: "@sundog_stained_glass",

  portfolioIntro: "Every piece is hand drawn, and made to order - prices are a rough guide and depend on size and complexity of the design.",
  orderIntro: "Fill in what you can below. Nothing here is final - it just gives me enough to send a first estimate.",
};

/**
 * SEARCH ENGINES (SEO) — what Google and social media previews show.
 * Titles: aim for under about 60 characters. Descriptions: about 150.
 * Each page title is followed automatically by " | Sundog Stained Glass".
 */
export const seo = {
  siteUrl: "https://www.sundogstainedglass.co.uk",

  homeTitle: "Sundog Stained Glass | Front Door Panels & Transoms, Bristol",
  homeDescription:
    "Handmade leaded stained glass front door panels and transom windows in Bristol and Bath. Victorian, Edwardian and contemporary designs, made to order.",

  portfolioTitle: "Stained Glass Portfolio",
  portfolioDescription:
    "Stained glass front door panels and transom windows, handmade in Bristol for homes across Bristol and Bath - with rough prices for each piece.",

  commissionTitle: "Commission a Stained Glass Panel",
  commissionDescription:
    "Tell me about your front door or transom window and get an estimate for a bespoke leaded stained glass panel, made by hand in Bristol.",

  // Places you want to be found in (used in the hidden business details for Google).
  areaServed: ["Bristol", "Bath"],

  // Paste your Google Business Profile link here (in quotes) to connect it
  // to the site, e.g. "https://g.page/r/...". Leave as null until then.
  googleBusinessUrl: "https://share.google/UAnLERu8b9wZMF1mB" as string | null,

  // Business address, matching the Google Business Profile exactly.
  // Only used in the hidden business details for Google, not shown on the page.
  streetAddress: "51 Churchill Rd",
  addressLocality: "Bristol",
  postalCode: "BS4 3RN",
};

/**
 * The three "In the workshop" photos on the homepage. Edit photos by dropping
 * them in /public/images/ and setting the path, e.g. "/images/workshop-1.jpg".
 */
export const galleryImages: { image: string | null; caption: string; palette: number }[] = [
  { image: "/images/workshop-1.jpg", caption: "Hand cutting glass on the workbench", palette: 0 },
  { image: "/images/workshop-2.jpg", caption: "Leading the panel", palette: 1 },
  { image: "/images/workshop-3.jpg", caption: "Soldering each lead joint", palette: 3 },
];

/** The 5-step "how it works" row at the top of the commission page. */
export const steps = [
  { title: "Tell me about it", desc: "Design ideas, rough measurements and how to reach you." },
  { title: "Get an estimate", desc: "A rough price and any questions, usually within 2-3 days." },
  { title: "Confirm & deposit", desc: "Agree the design and pay a deposit to secure your slot." },
  { title: "Made by hand", desc: "Cut, leaded, soldered and polished in the workshop - typically 2-3 weeks." },
  { title: "Deliver or collect", desc: "I can deliver within the south west, or you are welcome to collect from the worskop." },
];

export type PortfolioItem = {
  code: string;
  title: string;
  price: string;
  desc: string;
  /** null shows generated glass artwork; set a path under /public/images/ for a real photo. */
  image: string | null;
  /**
   * The real photo's exact pixel width and height (only needed when `image`
   * is set). The portfolio grid is a masonry layout — each photo keeps its
   * own natural shape instead of being cropped to fit a fixed box, so these
   * numbers must match the actual file exactly or the photo can look
   * stretched. Always come as a pair from whoever prepared the photo.
   */
  imageWidth?: number;
  imageHeight?: number;
  palette: number;
};

/**
 * Portfolio items. Add a new one by copying a block and giving it a unique
 * `code` — new pieces use plain numbers: "001", "002", "003", and so on.
 */
export const portfolio: PortfolioItem[] = [
  {
    code: "001",
    title: "Victorian Stained Glass Door Panels",
    price: "From £600",
    desc: "A pair of Victorian-style door panels, with a rosette and two diamond motifs, in traditional cathedral stained glass.",
    image: "/images/portfolio-001.jpg",
    imageWidth: 1000,
    imageHeight: 1749,
    palette: 0,
  },
  {
    code: "002",
    title: "Victorian Transom Window Panel",
    price: "From £360",
    desc: "A Victorian-style panel with a central rosette and rondels, mixing traditional cathedral glass with a more modern water-pattern clear to bring in light.",
    image: "/images/portfolio-002.jpg",
    imageWidth: 870,
    imageHeight: 499,
    palette: 2,
  },
  {
    code: "003",
    title: "Victorian Style Entrance Way",
    price: "From £1,200",
    desc: "Bespoke Victorian-style stained glass door panels, with matching transom window.",
    image: "/images/portfolio-003-v2.jpg",
    imageWidth: 1000,
    imageHeight: 1449,
    palette: 1,
  },
  {
    code: "004",
    title: "Victorian Transom With House Number",
    price: "From £420",
    desc: "Victorian-style transom window panel, with an etched house number available in any colour.",
    image: "/images/portfolio-004.jpg",
    imageWidth: 1200,
    imageHeight: 498,
    palette: 2,
  },
  {
    code: "005",
    title: "Earth & Moon Window Panel",
    price: "From £250",
    desc: "A traditional Victorian-style panel, commissioned as a tribute to my client’s daughters, with two roundels representing the goddesses of the earth and moon.",
    image: "/images/portfolio-005-v2.jpg",
    imageWidth: 1000,
    imageHeight: 1393,
    palette: 3,
  },
  {
    code: "006",
    title: "Quality Street Coloured Front Door Panels",
    price: "From £570",
    desc: "Four Victorian-style panels for a composite front door, commissioned in Quality Street-inspired colours around a Bristol blue and white centre diamond.",
    image: "/images/portfolio-006.jpg",
    imageWidth: 1200,
    imageHeight: 886,
    palette: 0,
  },
  {
    code: "007",
    title: "Art Deco Long Window Panel",
    price: "From £1,300",
    desc: "An original Art Deco-style design, made for a client in Bristol for a floor-to-ceiling window in a kitchen extension.",
    image: "/images/portfolio-007.jpg",
    imageWidth: 594,
    imageHeight: 2048,
    palette: 1,
  },
];

/**
 * Commission form copy and behaviour. `orderConfig` controls which fields
 * are required — flip a value to `true`/`false` to change what customers
 * must fill in before they can submit.
 */
export const orderForm = {
  legendProject: "Your project",
  projectNote: "None of these are essential on their own — just give us enough to picture the piece.",
  notesLabel: "Describe the design",
  notesHelp: "Needed if you haven't added a portfolio piece, photo or drawing above.",
  // Set to true to show the "Choose your colours" section on the commission
  // page again, once the colour tool is ready.
  showColourSection: false,
  legendColour: "Choose your colours",
  colourHeadline: "Coming in the next iteration",
  colourBody:
    "An interactive tool for picking your own colours and filling in a pattern is on its way. For now, a reference photo, sketch or the notes above work just as well.",
  legendMeasurements: "Measurements",
  tightHelp: "The frame's inner opening — where the glass actually sits. An estimate is fine for now.",
  visibleHelp: "What you'll actually see once it's fitted. Estimate if you're not sure.",
  legendDetails: "Your details",
};

export const orderConfig = {
  // Every enquiry always needs a portfolio piece, a photo, a drawing, OR
  // written notes (that rule isn't a toggle — it's how the form makes sense).
  tightRequired: true,
  visibleRequired: true,
  emailRequired: true,
  phoneRequired: false,
};

/**
 * Where new-order notification emails are sent. Using your real inbox for
 * now (not the not-yet-real hello@sundogstainedglass.co.uk above) because
 * Resend can only deliver to this address until a real domain is verified —
 * see the deployment notes for how to move this to a business inbox later.
 */
export const notifyEmail = "jamie.webb182@gmail.com";
