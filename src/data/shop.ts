// கடை விவரங்கள்: மாற்ற வேண்டியதை இங்கே மட்டும் மாற்றினால் போதும்.
export const shop = {
  name: "சதீஷ் டெய்லர் ஷாப்",
  nameEn: "Sathish Tailor Shop",
  phone: "95515 48148",
  phoneIntl: "919551548148",
  email: "sathishtailorsshop@gmail.com",
  instagram: "sathishtailorshop",
  maps: "https://www.google.com/maps?cid=5229271646744359361",
  address: "கல்லகம், தமிழ்நாடு 621653",
  geo: { lat: 11.0279375, lng: 79.0013125 },
};

// photo = public/photos/<photo>.jpg
export const services = [
  { name: "பிளவுஸ்", photo: "blouse", text: "நெக், கை டிசைன் உங்கள் விருப்பப்படி." },
  { name: "பிரைடல் பிளவுஸ்", photo: "bridal", text: "முகூர்த்தப் புடவைக்கு ஏற்ற பிளவுஸ்." },
  { name: "சுடிதார், டிரெஸ்", photo: "chudi", text: "தினசரிக்கும் விசேஷத்துக்கும், உங்கள் அளவுக்கே." },
  { name: "சட்டை, பேன்ட்", photo: "shirt", text: "தனியாகவும், செட்டாகவும் தைக்கிறோம்." },
  { name: "யூனிஃபார்ம்", photo: "uniform", text: "பள்ளி, அலுவலக யூனிஃபார்ம்." },
  { name: "குழந்தைகள் உடை", photo: "kids", text: "குழந்தைகளின் அளவுக்கு ஏற்ற உடைகள்." },
  { name: "ஆல்டரேஷன்", photo: "alteration", text: "லூஸ், டைட், நீளம் சரி செய்து தருகிறோம்." },
];
export const items = services.map((s) => s.name);

export const steps = [
  { name: "துணி", text: "உங்களுக்குப் பிடித்த துணியைக் கொண்டு வாருங்கள்." },
  { name: "அளவு", text: "உங்கள் அளவை எடுத்து, துணியில் குறிக்கிறோம்." },
  { name: "வெட்டு", text: "குறித்த கோட்டில் ஒவ்வொரு பாகமாக வெட்டுகிறோம்." },
  { name: "தையல்", text: "பாகங்களைச் சேர்த்துத் தைக்கிறோம்." },
  { name: "ரெடி", text: "பார்டர் வைத்து முடித்ததும், போட்டுப் பார்த்து வாங்கிக் கொள்ளுங்கள்." },
];

// "துணியிலிருந்து பிளவுஸ் வரை" வீடியோ: public/making.mp4 போட்டு, இங்கே "making.mp4" என்று எழுதவும்.
// காலியாக இருந்தால் வரைபட அனிமேஷன் வரும்.
export const makingVideo: string = "making.mp4";

// Gallery: படங்களை public/gallery-க்குள் போட்டு, இங்கே ஒரு வரி சேர்க்கவும்.
// { src: "gallery/blouse-1.jpg", name: "பிரைடல் பிளவுஸ்" }
export const gallery: { src: string; name: string }[] = [];
