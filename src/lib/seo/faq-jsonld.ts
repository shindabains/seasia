import { getDatabase } from "@/lib/db/connection";
import type { FAQ } from "@/lib/db/models";

/**
 * Load active FAQs mapped to a content slug and/or MongoDB id, with schema enabled.
 */
export async function buildFaqPageJsonLd(
  slug: string,
  contentMongoId?: string,
): Promise<Record<string, unknown> | null> {
  try {
    const db = await getDatabase();
    const faqsCollection = db.collection<FAQ>("faqs");

    const or: Record<string, unknown>[] = [{ mappedTo: slug }];
    if (contentMongoId) {
      or.push({ mappedToBlogId: contentMongoId });
    }

    const faqs = await faqsCollection
      .find({
        status: "Active",
        schemaEnabled: true,
        $or: or,
      })
      .sort({ createdAt: 1 })
      .toArray();

    const mainEntity = faqs.flatMap((faq) =>
      (faq.questions || [])
        .filter(
          (q) =>
            typeof q.question === "string" &&
            q.question.trim() &&
            typeof q.answer === "string" &&
            q.answer.trim(),
        )
        .map((q) => ({
          "@type": "Question",
          name: q.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: q.answer,
          },
        })),
    );

    if (mainEntity.length === 0) return null;

    return {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity,
    };
  } catch (error) {
    console.error("Error building FAQ schema:", error);
    return null;
  }
}
