export async function getSurah(surahNumber: number) {
  const res = await fetch(
    `https://api.alquran.cloud/v1/surah/${surahNumber}`
  );
  const json = await res.json();

  return json.data.ayahs.map((ayah: any) => ({
    text: ayah.text,
    surah: surahNumber,
    ayahNumber: ayah.numberInSurah,
  }));
}