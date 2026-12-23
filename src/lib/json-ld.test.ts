import { describe, expect, it } from "vitest";
import { converters, faqs } from "./content/reference";
import { getTagPage } from "./content/tag-docs";
import {
  articleBlocksToPlainText,
  converterJsonLd,
  faqAnswerText,
  faqPageJsonLd,
  organizationJsonLd,
  tagTechArticleJsonLd,
} from "./json-ld";

describe("json-ld helpers", () => {
  it("includes an organization logo", () => {
    const data = organizationJsonLd();
    expect(data["@id"]).toBe("https://www.htmltables.io/#organization");
    expect(data.logo).toEqual({
      "@type": "ImageObject",
      url: "https://www.htmltables.io/icon",
    });
  });

  it("emits HowTo steps for converters", () => {
    const csv = converters[0]!;
    const data = converterJsonLd(csv);
    const graph = data["@graph"];
    expect(graph.map((item) => item["@type"])).toEqual(["WebApplication", "HowTo"]);
    const howTo = graph[1] as { step: unknown[] };
    expect(howTo.step).toHaveLength(csv.steps.length);
  });

  it("uses FAQ body copy as the accepted answer", () => {
    const faq = faqs[0]!;
    const page = faqPageJsonLd([{ question: faq.question, answer: faqAnswerText(faq) }]);
    const entity = page.mainEntity[0] as { acceptedAnswer: { text: string } };
    expect(page["@type"]).toBe("FAQPage");
    expect(entity.acceptedAnswer.text).toContain("The generator, converters, and reference pages are free");
  });

  it("marks tag docs as TechArticle", () => {
    const doc = getTagPage("table");
    expect(doc).toBeTruthy();
    expect(tagTechArticleJsonLd(doc!)["@type"]).toBe("TechArticle");
  });

  it("flattens article blocks to plain text", () => {
    expect(
      articleBlocksToPlainText([
        { type: "heading", level: 2, text: "Start", id: "start" },
        { type: "paragraph", text: "Keep files in the browser." },
      ]),
    ).toBe("Start Keep files in the browser.");
  });
});
