export const siteData = {
  brand: "John & Jancy Digital Photo",
  tagline: "Photography Studio in Tiruchirappalli",
  highlight: "4.9 ★ (Google Reviews)",

  phoneDisplay: "98949 36742",
  phoneE164: "9894936742", // optional: "+919894936742"

  ownerEmail: "vasanththomas1985@gamil.com",

  addressLine1: "Koothur",
  addressLine2: "Tiruchirappalli, Tamil Nadu 621216",
  businessHours: [{ day: "Mon - Sun", time: "Open · Closes 8:30 PM" }],

  cta: {
    primary: { label: "Call", href: "tel:9894936742" },
    secondary: {
      label: "Directions",
      href:
        "https://www.google.com/maps/dir//John+%26+Jancy+Digital+Photo,+Koothur,+Tiruchirappalli,+Tamil+Nadu+621216/@10.3930557,76.1203869,14z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3baaf6ece8de99cb:0x131a73691e776c33!2m2!1d78.7173438!2d10.8862386?hl=en-IN&entry=ttu&g_ep=EgoyMDI2MDQyMi4wIKXMDSoASAFQAw%3D%3D",
    },
  },

  about: [
    "We provide quality photo & video services with quick response and professional finishing.",
    "Studio located at Koothur, Tiruchirappalli. Affordable pricing and neat work.",
  ],

  services: [
    { title: "Photo Shoot", desc: "Portraits, family, kids, functions & events." },
    { title: "Wedding Photography", desc: "Traditional + candid coverage (based on requirement)." },
    { title: "Video Coverage", desc: "Event video recording & editing." },
    { title: "Photo Printing", desc: "High-quality prints and album works." },
    { title: "Passport Size Photos", desc: "Quick passport size photo service." },
    { title: "Photo Editing", desc: "Retouching, color correction & enhancements." },
  ],

  galleryCategories: [
  {
    id: "wedding",
    title: "Wedding",
    cover: "/gallery/mrg1.png",
    items: ["/gallery/mrg2.png", "/gallery/mrg3.png","/gallery/mrg4.png","/gallery/mrg5.png","/gallery/mrg6.png","/gallery/mrg7.png","/gallery/mrg8.png","/gallery/mrg9.png","/gallery/mrg10.png"], // add more if you have
  },
  {
    id: "portrait",
    title: "Portrait",
    cover: "/gallery/port1.png",
    items: ["/gallery/port2.png", "/gallery/port7.png","/gallery/port4.png","/gallery/port5.png","/gallery/port6.png"],
  },
  {
    id: "family",
    title: "Family",
    cover: "/gallery/fam4.png",
    items: ["/gallery/fam2.png", "/gallery/fam3.png","/gallery/fam4.png","/gallery/fam5.png","/gallery/fam6.png",],
  },
],
  gallery: [
    { src: "/gallery/img1.png", alt: "Wedding" },
    { src: "/gallery/img2.png", alt: "Portrait" },
    { src: "/gallery/img3.png", alt: "Family" },
    { src: "/gallery/img4.png", alt: "Studio" },
    { src: "/gallery/img5.png", alt: "Event" },
    { src: "/gallery/img6.png", alt: "Couple" },
  ],

  reviews: [
    { name: "Senthil Kumar", text: "Best quality cheap rate awesome work" },
    { name: "M.senthil", text: "Good work good quality the best response" },
    { name: "vsangeetha", text: "Best work good quality" },
    { name: "Devika Sri", text: "Good quality best performance" },
    { name: "Krubha Athirathinam", text: "Very professional! Highly recommended." },
  ],

  socials: {
  whatsapp: {
    label: "WhatsApp",
    // 91 + number (India). message optional
    href: "https://wa.me/919894936742?text=Hi%20John%20%26%20Jancy%20Digital%20Photo",
  },
  instagram: {
    label: "Instagram",
    href: "https://wa.me/919894936742?text=Hi%20John%20%26%20Jancy%20Digital%20Photo",
  },
  telegram: {
    label: "Telegram",
    href: "https://wa.me/919894936742?text=Hi%20John%20%26%20Jancy%20Digital%20Photo",
  },
},

  mapEmbedUrl: "https://www.google.com/maps?q=10.8862386,78.7173438&output=embed",
};

