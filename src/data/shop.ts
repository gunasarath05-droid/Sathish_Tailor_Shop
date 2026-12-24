// கடை விவரங்கள்: மாற்ற வேண்டியதை இங்கே மட்டும் மாற்றினால் போதும்.
// ta = தமிழ் பக்கம், en = English பக்கம் (/en/). மற்ற வாசகங்கள்: src/data/text.ts
export type Lang = "ta" | "en";

export const site = (process.env.NEXT_PUBLIC_SITE_URL || "https://sathishtailor.vercel.app").replace(/\/+$/, "");

export const shop = {
  name: { ta: "சதீஷ் டெய்லர் ஷாப்", en: "Sathish Tailor Shop" },
  phone: "95515 48148",
  phoneIntl: "919551548148",
  email: "sathishtailorsshop@gmail.com",
  instagram: "sathishtailorshop",
  maps: "https://www.google.com/maps?cid=5229271646744359361",
  address: { ta: "கல்லகம், தமிழ்நாடு 621653", en: "Kallagam, Tamil Nadu 621653" },
  geo: { lat: 11.0279375, lng: 79.0013125 },
};

// photo = public/photos/<photo>.jpg
export const services = [
  { photo: "blouse", ta: { name: "பிளவுஸ்", text: "நெக், கை டிசைன் உங்கள் விருப்பப்படி." }, en: { name: "Blouse", text: "Neck and sleeve designs, just the way you like." } },
  { photo: "bridal", ta: { name: "பிரைடல் பிளவுஸ்", text: "முகூர்த்தப் புடவைக்கு ஏற்ற பிளவுஸ்." }, en: { name: "Bridal blouse", text: "A blouse to match your wedding saree." } },
  { photo: "chudi", ta: { name: "சுடிதார், டிரெஸ்", text: "தினசரிக்கும் விசேஷத்துக்கும், உங்கள் அளவுக்கே." }, en: { name: "Chudidhar, dress", text: "For every day and for functions, made to your size." } },
  { photo: "shirt", ta: { name: "சட்டை, பேன்ட்", text: "தனியாகவும், செட்டாகவும் தைக்கிறோம்." }, en: { name: "Shirt, pant", text: "Stitched separately or as a set." } },
  { photo: "uniform", ta: { name: "யூனிஃபார்ம்", text: "பள்ளி, அலுவலக யூனிஃபார்ம்." }, en: { name: "Uniform", text: "School and office uniforms." } },
  { photo: "kids", ta: { name: "குழந்தைகள் உடை", text: "குழந்தைகளின் அளவுக்கு ஏற்ற உடைகள்." }, en: { name: "Kids’ wear", text: "Clothes made to your child’s size." } },
  { photo: "alteration", ta: { name: "ஆல்டரேஷன்", text: "லூஸ், டைட், நீளம் சரி செய்து தருகிறோம்." }, en: { name: "Alteration", text: "We fix loose, tight and too-long clothes." } },
];

export const steps = [
  { ta: { name: "துணி", text: "உங்களுக்குப் பிடித்த துணியைக் கொண்டு வாருங்கள்." }, en: { name: "Cloth", text: "Bring the cloth you love." } },
  { ta: { name: "அளவு", text: "உங்கள் அளவை எடுத்து, துணியில் குறிக்கிறோம்." }, en: { name: "Measure", text: "We take your measurements and mark them on the cloth." } },
  { ta: { name: "வெட்டு", text: "குறித்த கோட்டில் ஒவ்வொரு பாகமாக வெட்டுகிறோம்." }, en: { name: "Cut", text: "We cut each piece along the marked lines." } },
  { ta: { name: "தையல்", text: "பாகங்களைச் சேர்த்துத் தைக்கிறோம்." }, en: { name: "Stitch", text: "We join the pieces and stitch them." } },
  { ta: { name: "ரெடி", text: "பார்டர் வைத்து முடித்ததும், போட்டுப் பார்த்து வாங்கிக் கொள்ளுங்கள்." }, en: { name: "Ready", text: "Once the border is on, try it and take it home." } },
];

// "துணியிலிருந்து பிளவுஸ் வரை" வீடியோ: public/making.mp4 போட்டு, இங்கே "making.mp4" என்று எழுதவும்.
// காலியாக இருந்தால் வரைபட அனிமேஷன் வரும்.
export const makingVideo: string = "making.mp4";
// மொபைலுக்கான சிறிய வீடியோ. making.mp4-ஐ மாற்றினால் இதையும் மாற்றவும், அல்லது "" என்று விடவும்.
export const makingVideoMobile: string = "making-m.mp4";

// Gallery: படங்களை public/gallery-க்குள் போட்டு, இங்கே ஒரு வரி சேர்க்கவும்.
// { src: "gallery/blouse-1.jpg", ta: "பிரைடல் பிளவுஸ்", en: "Bridal blouse" }
export const gallery: { src: string; ta: string; en: string }[] = [];
