import { getSurah } from "@/services/quran.service";
import { getDhikrByCategory } from "@/services/dhikr.service";
import { getHadiths } from "@/services/hadith.service";

const CATEGORY_MAP: Record<string, number[]> = {
  huzn: [12, 94],        // يوسف – الشرح
  anger: [41],
  stress: [65],
  finance: [2],
};

export const resolvers = {
  Query: {
    categories: () => [
      "huzn",
      "anger",
      "stress",
      "finance",
    ],

    categoryContent: async (_: any, { slug }: { slug: string }) => {
      const surahs = CATEGORY_MAP[slug] || [];

      const ayat = (
        await Promise.all(surahs.map(getSurah))
      ).flat();

      const adhkar = await getDhikrByCategory(slug);

      const ahadith = await getHadiths();

      return {
        ayat,
        adhkar,
        ahadith,
      };
    },
  },
};