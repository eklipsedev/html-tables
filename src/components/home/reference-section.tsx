import { SectionHeading } from "@/components/home/section-heading";
import { ReferenceExplorer } from "@/components/home/table-anatomy";
import { cssProperties, htmlAttributes, htmlTags } from "@/lib/content/reference";
import { implementedNav } from "@/lib/site";

const elementSlugs = ["table", "thead", "tbody", "tr", "td", "th"];
const attributeSlugs = ["colspan", "rowspan"];
const propertySlugs = ["vertical-align", "background-color", "font-size", "white-space"];

export function ReferenceSection() {
  const elements = elementSlugs
    .map((slug) => htmlTags.find((item) => item.slug === slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const attributes = attributeSlugs
    .map((slug) => htmlAttributes.find((item) => item.slug === slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const properties = propertySlugs
    .map((slug) => cssProperties.find((item) => item.slug === slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <section className="home-section">
      <SectionHeading
        eyebrow="Developer reference"
        title="Get to know HTML tables."
        description="Explore the elements, attributes, and CSS properties behind modern HTML tables."
      />
      <ReferenceExplorer
        elements={elements}
        attributes={attributes}
        properties={properties}
        tagsHref={implementedNav.tags.href}
        attributesHref={implementedNav.attributes.href}
        propertiesHref={implementedNav.properties.href}
      />
    </section>
  );
}
