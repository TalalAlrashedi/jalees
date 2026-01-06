const API_KEY = process.env.HADITH_API_KEY;

export async function getHadiths() {
  const res = await fetch(
    `https://hadithapi.com/api/v1/hadiths/bukhari/1?api_key=${API_KEY}`
  );

  const json = await res.json();

  return json.hadiths.data.map((h: any) => ({
    text: h.hadithArabic,
    book: "البخاري",
    grade: h.status,
  }));
}