// The clinic's dentists: names, titles and photos as on the clinic's own team page,
// https://ozelvscadsp.com/en/yenibosna/team (27 December 2026). Update when the team changes.
const PROFILE = "https://ozelvscadsp.com/en/yenibosna/team/";

const team = [
  { id: "abdullah-kongoz", name: "Dt. Abdullah Kongöz" },
  { id: "aysenur-akin", name: "Dt. Ayşenur Akın" },
  { id: "sumeyye-metin", name: "Dt. Sümeyye Metin" },
  { id: "rumeysa-sevindik", name: "Dr. Dt. Rümeysa Nur Sevindik", field: "prosthodontics" },
  { id: "sinem-polat", name: "Dt. Sinem Polat" },
  { id: "deniz-uygar", name: "Dt. Deniz Uygar" },
  { id: "atakan-zogo", name: "Dr. Dt. Atakan Zogo", field: "surgery" },
  { id: "aysenur-gurkan", name: "Dt. Ayşe Nur Gürkan" },
  { id: "helin-akin", name: "Dt. Helin Akın" },
  { id: "fatma-eda-bayar", name: "Dt. Fatma Eda Bayar" },
];

const texts = {
  en: { title: "The dentists at the clinic", profile: "Profile on the clinic's website", general: "Dentistry", prosthodontics: "Prosthodontics: crowns, bridges and dentures", surgery: "Dentistry, doctorate in oral and maxillofacial surgery" },
  ar: { title: "أطباء العيادة", profile: "صفحة الطبيب في موقع العيادة", general: "طب الأسنان", prosthodontics: "تعويضات الأسنان: التيجان والجسور والأطقم", surgery: "طب الأسنان، ودكتوراه في جراحة الفم والوجه والفكين" },
  de: { title: "Das Zahnärzteteam der Klinik", profile: "Profil auf der Website der Klinik", general: "Zahnmedizin", prosthodontics: "Prothetik: Kronen, Brücken und Prothesen", surgery: "Zahnmedizin, Promotion in Mund-, Kiefer- und Gesichtschirurgie" },
  ru: { title: "Стоматологи клиники", profile: "Профиль на сайте клиники", general: "Стоматология", prosthodontics: "Ортопедическая стоматология: коронки, мосты и протезы", surgery: "Стоматология, докторская степень по челюстно-лицевой хирургии" },
};

export default function getDoctors(lang) {
  const t = texts[lang];
  return {
    title: t.title,
    profile: t.profile,
    list: team.map(({ id, name, field = "general" }) => ({ name, specialty: t[field], photo: `/doctors/${id}.jpg`, url: PROFILE + id })),
  };
}
