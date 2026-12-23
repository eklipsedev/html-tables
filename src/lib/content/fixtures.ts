import { remainingGuides } from "./guides";
import type { Article } from "./types";

export const stickyHeaderArticle: Article = {
  slug: "creating-a-sticky-header-for-html-tables",
  title: "Creating a Sticky Header for HTML Tables",
  description:
    "Keep column labels visible while people scroll a long HTML table by combining semantic markup with a small amount of CSS.",
  author: "Josh Hartman",
  authorTitle: "Founder of HTML Tables",
  authorBio: "Josh Hartman builds HTML Tables, a free visual generator and educational resource for semantic HTML tables.",
  publishedAt: "2024-04-08",
  updatedAt: "2024-04-08",
  category: { slug: "table-styling", title: "Table styling" },
  relatedSlugs: ["html-table-borders", "beginners-guide-to-html-tables"],
  relatedTagSlugs: ["thead", "th"],
  body: [
    {
      type: "paragraph",
      text: "Long tables are hard to scan once the header row leaves the viewport. A sticky header keeps those labels in place so each value stays attached to the correct column.",
    },
    { type: "heading", level: 2, text: "Start with semantic markup", id: "start-with-semantic-markup" },
    {
      type: "paragraph",
      text: "Use a real table, a header section, and header cells. Sticky positioning works best when the header is already marked up as a thead.",
    },
    {
      type: "code",
      language: "html",
      filename: "table.html",
      code: `<table>
  <thead>
    <tr>
      <th>Product</th>
      <th>Price</th>
      <th>Stock</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Apple</td>
      <td>2.99</td>
      <td>12</td>
    </tr>
  </tbody>
</table>`,
    },
    { type: "heading", level: 2, text: "Add the sticky CSS", id: "add-the-sticky-css" },
    { type: "heading", level: 3, text: "Give the header a solid background", id: "give-the-header-a-solid-background" },
    {
      type: "code",
      language: "css",
      filename: "table.css",
      code: `.inventory thead th {
  position: sticky;
  top: 0;
  background: #18181b;
  color: #ffffff;
}

.inventory {
  overflow: auto;
  max-height: 240px;
}`,
    },
    {
      type: "callout",
      tone: "tip",
      text: "Give the sticky header a solid background. Transparent headers let body rows show through while scrolling.",
    },
    { type: "heading", level: 2, text: "Working example", id: "working-example" },
    {
      type: "paragraph",
      text: "This example uses the same table model as the generator. Open it to keep editing, or copy the HTML and CSS.",
    },
    { type: "example", exampleId: "sticky-header", title: "Inventory table with a sticky header" },
    { type: "heading", level: 2, text: "Keep the table accessible", id: "keep-the-table-accessible" },
    {
      type: "paragraph",
      text: "A caption, header cells, and a scrollable wrapper with overflow make the table easier to use with keyboards and assistive technology.",
    },
  ],
};

export const articles: Article[] = [stickyHeaderArticle, ...remainingGuides];

export function getFixtureArticle(slug: string): Article | null {
  return articles.find((article) => article.slug === slug) ?? null;
}
