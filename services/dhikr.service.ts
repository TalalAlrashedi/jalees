export async function getDhikrByCategory(slug: string) {
  const res = await fetch(
    `https://dua-dhikr.vercel.app/categories/${slug}`
  );

  if (!res.ok) return [];

  return res.json();
}