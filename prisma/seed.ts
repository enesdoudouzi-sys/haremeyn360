import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
const courses = [
  { slug: "kabe", title: "Kâbe'nin Tarihi ve İnşası", category: "TARİH", description: "Kâbe'nin İbrahimî mirası, Mekke'nin tarihsel gelişimi ve kutsal mekânın dönüşümü.", sortOrder: 1 },
  { slug: "mekke", title: "Peygamberimizin Mekke Dönemi", category: "SİYER", description: "Mekke toplumunun yapısı, vahyin başlangıcı ve hicrete uzanan süreç.", sortOrder: 2 },
  { slug: "umre", title: "Umre ve İbadet Rehberi", category: "İBADET", description: "İhram, tavaf, sa'y ve tıraş aşamalarının adım adım öğrenilmesi.", sortOrder: 3 },
  { slug: "medine", title: "Medine ve Mescid-i Nebevî", category: "ZİYARET", description: "Hicret, Medine toplumu ve Mescid-i Nebevî'nin tarihî gelişimi.", sortOrder: 4 },
  { slug: "osmanli", title: "Osmanlı Haremeyn Hizmetleri", category: "TARİH", description: "Surre alayları, hizmet kurumları, Haremeyn vakıfları ve kutsal mekânların bakımı.", sortOrder: 5 },
  { slug: "hilafet", title: "İslam Tarihinde Haremeyn", category: "TARİH", description: "Raşidîn, Emevî, Abbâsî, Memlük ve modern dönemlerde Haremeyn.", sortOrder: 6 }
];
const duas = [
  { slug: "rabbena-atina", title: "Rabbena âtinâ", arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ", transliteration: "Rabbenâ âtinâ fid-dünyâ haseneten ve fil-âhireti haseneten ve kınâ azâben-nâr.", translation: "Rabbimiz! Bize dünyada iyilik, ahirette de iyilik ver ve bizi ateş azabından koru.", source: "Bakara 2/201" },
  { slug: "mescide-giris", title: "Mescide giriş duası", arabic: "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ", transliteration: "Allahümmeftah lî ebvâbe rahmetik.", translation: "Allah’ım, bana rahmetinin kapılarını aç.", source: "Sahih Müslim" }
];
const history = [
  { slug: "ibrahim-insa", period: "İbrahimî gelenek", title: "Kâbe'nin inşası", yearLabel: "İbrahimî gelenek", summary: "Kur’an'da İbrahim ve İsmail'in Beyt'in temellerini yükseltmesi anlatılır.", sortOrder: 1 },
  { slug: "mekke-vahiy", period: "Siyer", title: "Mekke'de nübüvvet dönemi", yearLabel: "610–622", summary: "İlk vahiy, tebliğ, toplumsal baskılar ve hicrete uzanan süreç.", sortOrder: 2 },
  { slug: "hicret-medine", period: "Siyer", title: "Hicret ve Medine", yearLabel: "622", summary: "Müslüman toplumun Medine'de kurumsallaşması.", sortOrder: 3 },
  { slug: "osmanli-haremeyn", period: "Osmanlı tarihi", title: "Osmanlı Haremeyn hizmetleri", yearLabel: "1517–1916", summary: "Hac yolları, surre, vakıflar ve kutsal mekânlara yönelik hizmetler.", sortOrder: 4 },
  { slug: "modern-haremeyn", period: "Modern tarih", title: "Modern Haremeyn", yearLabel: "20. yüzyıl–günümüz", summary: "Genişletmeler, ulaşım, hizmet altyapısı ve ziyaret yönetimi.", sortOrder: 5 }
];
async function main() {
  for (const course of courses) await prisma.course.upsert({ where: { slug: course.slug }, update: course, create: course });
  for (const event of history) await prisma.historicalEvent.upsert({ where: { slug: event.slug }, update: event, create: event });
  for (const dua of duas) await prisma.dua.upsert({ where: { slug: dua.slug }, update: dua, create: dua });
}
main().catch((error) => { console.error(error); process.exitCode = 1; }).finally(async () => prisma.$disconnect());
