// இணையதளத்தின் வாசகங்கள், இரண்டு மொழிகளிலும். கடை விவரங்கள்: src/data/shop.ts
import type { Lang } from "./shop";

const ta = {
  home: "/",
  other: { href: "/en/", label: "English", lang: "en" },
  title: "Sathish Tailor Shop, Kallagam | சதீஷ் டெய்லர் ஷாப், கல்லகம்",
  description: "Ladies and gents tailor in Kallagam: blouse, bridal blouse, chudidhar, shirt, pant, uniform stitching and alterations. Order on WhatsApp: 95515 48148.",
  logo: "சதீஷ் Tailor Shop",
  nav: { services: "சேவைகள்", making: "எப்படி தைக்கிறோம்", visit: "கடை முகவரி" },
  hero: {
    alt: "பழைய தையல் மெஷினில் துணி தைக்கும் கைகள்",
    title: "உங்கள் அளவுக்கே அழகாகத் தைக்கிறோம்",
    text: "பெண்கள், ஆண்கள், குழந்தைகள் அனைவருக்கும் கல்லகத்தில் தைத்துத் தருகிறோம்.",
    cta: "WhatsApp-இல் ஆர்டர் செய்ய",
    state: "துணி உங்களுடையது. அதை உங்களுக்கே பொருந்த வைப்பது எங்கள் வேலை.",
  },
  services: { title: "என்னென்ன தைக்கிறோம்", prev: "முந்தையது", next: "அடுத்தது", order: "ஆர்டர்", orderItem: (s: string) => s + " ஆர்டர் செய்ய" },
  making: { title: "துணியிலிருந்து பிளவுஸ் வரை", video: "துணி பிளவுஸாக மாறும் வீடியோ", drawing: "துணி பிளவுஸாக மாறும் படம்" },
  story: {
    title: "விசேஷத்துக்கும், தினசரிக்கும்",
    text: "கல்யாண பிளவுஸ் முதல் பள்ளி யூனிஃபார்ம் வரை, ஒவ்வொன்றையும் அணிபவரின் அளவுக்கே தைக்கிறோம்.",
    cta: "ஆர்டர் செய்ய",
    alt1: "தையல் மெஷினில் பட்டுத் துணி தைக்கும் கை",
    say: "சரியாகப் பொருந்தும் உடையில் ஒரு தனி நம்பிக்கை உண்டு.",
    alt2: "நூல்களும், துணி அளக்கும் கைகளும்",
    care: "அவசரமில்லாமல் அளந்து, கவனமாகத் தைப்பது எங்கள் வழக்கம்.",
    points: ["உங்கள் அளவை நேரில் எடுத்துத் தைக்கிறோம்", "போட்டுப் பார்த்த பிறகு வாங்கிக் கொள்ளலாம்", "பழைய உடைகளுக்கு ஆல்டரேஷன் உண்டு", "WhatsApp-இல் டிசைன் அனுப்பி ஆர்டர் செய்யலாம்"],
  },
  gallery: { title: "நாங்கள் தைத்தவை", label: "தைத்த உடைகளின் படங்கள்" },
  order: {
    title: "என்ன தைக்க வேண்டும், சொல்லுங்கள்",
    text: "இதை நிரப்பி அனுப்பினால், உங்கள் ஆர்டர் எழுதப்பட்ட நிலையில் WhatsApp திறக்கும். அங்கே Send அழுத்துங்கள். டிசைன் படத்தையும் சேர்த்து அனுப்பலாம்.",
    name: "உங்கள் பெயர்", item: "என்ன தைக்க வேண்டும்", qty: "எத்தனை", date: "எப்போது வேண்டும்", note: "வேறு விவரம்",
    hint: "நெக் டிசைன், லைனிங், அளவு…", send: "WhatsApp-இல் அனுப்ப", failed: "WhatsApp திறக்கவில்லையா?", retry: "இங்கே தொடுங்கள்",
    msg: { hello: "வணக்கம்", name: "பெயர்", item: "தைக்க", date: "தேவைப்படும் தேதி", note: "விவரம்" },
  },
  visit: {
    title: "கடைக்கு வாருங்கள்", maps: "Google Maps-இல் திறக்க",
    open: "இப்போது கடை திறந்திருக்கிறது", closed: "இப்போது கடை மூடியிருக்கிறது",
    hours: [["திங்கள் – சனி", "காலை 8 – இரவு 8:30"], ["ஞாயிறு", "காலை 8 – மாலை 4"]],
  },
  footer: { text: "பெண்கள், ஆண்கள், குழந்தைகள் அனைவருக்கும் அளவுக்கேற்ற தையல்.", see: "பார்க்க", hours: "கடை நேரம்", contact: "தொடர்பு", word: ["சதீஷ்", "டெய்லர்"] },
  bar: { label: "விரைவு தொடர்பு", order: "ஆர்டர்", call: "அழைக்க", hello: "வணக்கம், ஒரு விவரம் கேட்க வேண்டும்." },
};

const en: typeof ta = {
  home: "/en/",
  other: { href: "/", label: "தமிழ்", lang: "ta" },
  title: "Sathish Tailor Shop, Kallagam | Blouse, Shirt, Uniform Tailor",
  description: ta.description,
  logo: "Sathish Tailor Shop",
  nav: { services: "Services", making: "How we stitch", visit: "Find the shop" },
  hero: {
    alt: "Hands stitching cloth on an old sewing machine",
    title: "Stitched beautifully, to your exact size",
    text: "Tailoring for women, men and children in Kallagam.",
    cta: "Order on WhatsApp",
    state: "The cloth is yours. Making it fit you is our work.",
  },
  services: { title: "What we stitch", prev: "Previous", next: "Next", order: "Order", orderItem: (s) => "Order " + s },
  making: { title: "From cloth to blouse", video: "Video of cloth becoming a blouse", drawing: "Drawing of cloth becoming a blouse" },
  story: {
    title: "For functions and for every day",
    text: "From wedding blouses to school uniforms, we stitch each one to the wearer’s own size.",
    cta: "Place an order",
    alt1: "A hand stitching silk cloth on a sewing machine",
    say: "Clothes that fit well bring a confidence of their own.",
    alt2: "Spools of thread and hands measuring cloth",
    care: "We measure without hurry and stitch with care.",
    points: ["We take your measurements in person", "Try it on before you take it home", "Alterations for your old clothes", "Send your design and order on WhatsApp"],
  },
  gallery: { title: "Our work", label: "Photos of clothes we stitched" },
  order: {
    title: "Tell us what you want stitched",
    text: "Fill this in and WhatsApp opens with your order already written. Press Send there. You can add a photo of your design too.",
    name: "Your name", item: "What to stitch", qty: "How many", date: "When you need it", note: "Other details",
    hint: "Neck design, lining, size…", send: "Send on WhatsApp", failed: "WhatsApp did not open?", retry: "Tap here",
    msg: { hello: "Hello", name: "Name", item: "To stitch", date: "Needed by", note: "Details" },
  },
  visit: {
    title: "Visit the shop", maps: "Open in Google Maps",
    open: "The shop is open now", closed: "The shop is closed now",
    hours: [["Monday – Saturday", "8 am – 8:30 pm"], ["Sunday", "8 am – 4 pm"]],
  },
  footer: { text: "Made-to-measure tailoring for women, men and children.", see: "Explore", hours: "Shop hours", contact: "Contact", word: ["Sathish", "Tailor"] },
  bar: { label: "Quick contact", order: "Order", call: "Call", hello: "Hello, I have a question." },
};

export const text: Record<Lang, typeof ta> = { ta, en };
