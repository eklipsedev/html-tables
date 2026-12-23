import { defaultArticleAuthor } from "./article-taxonomy";
import type { Article, ArticleBlock, CalloutTone } from "./types";

function heading(text: string, level: 2 | 3 = 2): ArticleBlock {
  return {
    type: "heading",
    level,
    text,
    id: text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, ""),
  };
}

type GuideSection = {
  heading: string;
  level?: 2 | 3;
  paragraphs: string[];
  code?: { language: string; code: string; filename?: string; highlightLines?: number[] };
  callout?: { tone: CalloutTone; text: string; heading?: string };
  example?: { exampleId: string; title: string; description?: string; responsive?: boolean; caption?: string };
};

function guide(
  slug: string,
  title: string,
  description: string,
  publishedAt: string,
  categorySlug: string,
  categoryTitle: string,
  sections: GuideSection[],
  extras: Partial<Pick<Article, "relatedSlugs" | "relatedTagSlugs" | "relatedPropertySlugs">> = {},
): Article {
  const body: ArticleBlock[] = [];
  for (const section of sections) {
    body.push(heading(section.heading, section.level));
    for (const paragraph of section.paragraphs) {
      body.push({ type: "paragraph", text: paragraph });
    }
    if (section.example) {
      body.push({ type: "example", ...section.example });
    }
    if (section.code) {
      body.push({
        type: "code",
        language: section.code.language,
        code: section.code.code,
        filename: section.code.filename,
        highlightLines: section.code.highlightLines,
      });
    }
    if (section.callout) {
      body.push({ type: "callout", ...section.callout });
    }
  }
  const author = defaultArticleAuthor();
  return {
    slug,
    title,
    description,
    author: author.name,
    authorTitle: author.title,
    authorBio: author.bio,
    publishedAt,
    updatedAt: publishedAt,
    category: { slug: categorySlug, title: categoryTitle },
    relatedSlugs: extras.relatedSlugs,
    relatedTagSlugs: extras.relatedTagSlugs,
    relatedPropertySlugs: extras.relatedPropertySlugs,
    body,
  };
}

export const remainingGuides: Article[] = [
  guide(
    "beginners-guide-to-html-tables",
    "HTML Tables — A Beginner's Guide",
    "Learn the core HTML table tags, when to use a table, and how to keep the markup semantic and accessible.",
    "2024-03-12",
    "getting-started",
    "Getting started",
    [
      {
        heading: "Use tables for tabular data",
        paragraphs: [
          "An HTML table is the right tool when information belongs in rows and columns: prices, schedules, comparisons, or lab results. Page layout belongs in CSS Grid or Flexbox.",
        ],
      },
      {
        heading: "Start with a semantic structure",
        paragraphs: [
          "Wrap the grid in table, put column labels in thead with th cells, and keep data rows in tbody. A caption gives the table an accessible name.",
        ],
        example: {
          exampleId: "product-inventory",
          title: "A basic HTML table",
          description: "Preview the markup, then copy the HTML or open it in the generator.",
        },
        code: {
          language: "html",
          code: `<table>
  <caption>Quarterly sales</caption>
  <thead>
    <tr>
      <th scope="col">Quarter</th>
      <th scope="col">Revenue</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Q1</td>
      <td>$12,400</td>
    </tr>
  </tbody>
</table>`,
        },
      },
      {
        heading: "Keep it readable",
        paragraphs: [
          "Add a header row, avoid empty header cells, and wrap wide tables in a horizontally scrollable container on small screens. The generator on this site exports that structure for you.",
        ],
        callout: {
          tone: "tip",
          heading: "Keep layout out of tables",
          text: "Use CSS Grid or Flexbox for page layout. Tables describe relationships between data, not the structure of a homepage.",
        },
      },
    ],
    {
      relatedSlugs: ["creating-a-sticky-header-for-html-tables", "html-table-borders"],
      relatedTagSlugs: ["table", "caption", "th"],
      relatedPropertySlugs: ["background-color"],
    },
  ),
  guide(
    "can-i-learn-javascript-without-html-and-css",
    "Can I Learn JavaScript Without HTML and CSS?",
    "JavaScript is easier to learn after you understand HTML structure and CSS presentation.",
    "2024-05-02",
    "html-and-css",
    "HTML & CSS",
    [
      {
        heading: "HTML and CSS come first",
        paragraphs: [
          "JavaScript changes a page that already exists. If you cannot read the markup or the styles, it is harder to see what your script is supposed to update.",
          "Learn HTML enough to structure content, then CSS enough to style it. After that, JavaScript has something concrete to work with.",
        ],
      },
      {
        heading: "A practical order",
        paragraphs: [
          "Build a small page, style a table or form, then add a script that toggles a class or updates a cell. That sequence keeps each language attached to a visible result.",
        ],
      },
    ],
  ),
  guide(
    "how-to-bold-and-underline-in-html",
    "How to Bold and Underline in HTML",
    "Use strong, em, and text-decoration instead of presentational tags when you need emphasis.",
    "2024-04-18",
    "html-and-css",
    "HTML & CSS",
    [
      {
        heading: "Bold text",
        paragraphs: [
          "Use strong for important text and b when the weight is purely visual. Both render bold in most browsers, but strong carries meaning.",
        ],
        code: { language: "html", code: `<p>Status: <strong>In stock</strong></p>` },
      },
      {
        heading: "Underline text",
        paragraphs: [
          "Underline with CSS. Reserve underlines for links so people do not mistake ordinary text for navigation.",
        ],
        code: { language: "css", code: `.note { text-decoration: underline; }` },
      },
    ],
  ),
  guide(
    "how-to-create-an-html-table-with-no-border",
    "How to Create an HTML Table With No Border",
    "Remove table borders with CSS rather than deprecated HTML border attributes.",
    "2024-04-21",
    "table-styling",
    "Table styling",
    [
      {
        heading: "Turn borders off in CSS",
        paragraphs: [
          "Set border to none on the table and its cells. The HTML border attribute is obsolete and harder to control.",
        ],
        code: {
          language: "css",
          code: `table, th, td {
  border: none;
}`,
        },
      },
      {
        heading: "Keep structure even without lines",
        paragraphs: [
          "A borderless table still needs header cells and a caption. Use spacing, alignment, or a header background so the grid remains readable.",
        ],
      },
    ],
  ),
  guide(
    "how-to-display-sql-data-in-html",
    "How to Display SQL Data in HTML",
    "Render query results as a semantic HTML table instead of dumping raw rows onto the page.",
    "2024-06-03",
    "advanced-tables",
    "Advanced tables",
    [
      {
        heading: "Map columns to headers",
        paragraphs: [
          "Each SQL column becomes a th in the header row. Each result row becomes a tr of td cells. Escape values before inserting them into HTML.",
        ],
      },
      {
        heading: "Keep the query on the server",
        paragraphs: [
          "Fetch and format the data on the server, then send HTML or JSON to the browser. Do not put database credentials in client-side scripts.",
        ],
        code: {
          language: "html",
          code: `<table>
  <thead>
    <tr><th>Name</th><th>Role</th></tr>
  </thead>
  <tbody>
    <tr><td>Ada</td><td>Engineer</td></tr>
  </tbody>
</table>`,
        },
      },
    ],
  ),
  guide(
    "how-to-fix-dead-images-in-html",
    "How to Fix Dead Images in HTML",
    "Broken images usually come from a wrong path, a missing file, or a blocked remote URL.",
    "2024-06-11",
    "html-and-css",
    "HTML & CSS",
    [
      {
        heading: "Check the source",
        paragraphs: [
          "Open the image URL directly. If it 404s, correct the path or restore the file. Relative paths are resolved from the current page, not the site root, unless they start with /.",
        ],
      },
      {
        heading: "Provide fallback text",
        paragraphs: [
          "Always include alt text. If the image fails, people and screen readers still get the description.",
        ],
        code: { language: "html", code: `<img src="/images/chart.png" alt="Quarterly revenue chart">` },
      },
    ],
  ),
  guide(
    "how-to-hide-and-show-a-row-in-an-html-table",
    "How to Hide and Show a Row in an HTML Table",
    "Toggle a table row with a CSS class or the hidden attribute instead of deleting the markup.",
    "2024-07-01",
    "advanced-tables",
    "Advanced tables",
    [
      {
        heading: "Hide with CSS or hidden",
        paragraphs: [
          "Add a class such as is-hidden that sets display: none, or use the hidden attribute. Both keep the row in the document so you can show it again.",
        ],
        code: { language: "css", code: `tr.is-hidden { display: none; }` },
      },
      {
        heading: "Toggle with JavaScript",
        paragraphs: [
          "A button can add or remove the class. Keep the control outside the table if the action applies to the whole row.",
        ],
        code: {
          language: "javascript",
          code: `row.classList.toggle("is-hidden");`,
        },
      },
    ],
  ),
  guide(
    "how-to-make-an-html-table-with-rounded-corners",
    "How to Make an HTML Table With Rounded Corners",
    "Round a table with border-collapse: separate, overflow hidden, and a wrapper radius.",
    "2024-07-14",
    "table-styling",
    "Table styling",
    [
      {
        heading: "Why collapse fights radius",
        paragraphs: [
          "border-collapse: collapse ignores border-radius on many browsers. Switch to separate borders, or clip the table with a rounded wrapper.",
        ],
        code: {
          language: "css",
          code: `.table-wrap {
  overflow: hidden;
  border-radius: 8px;
  border: 1px solid #e4e4e7;
}
table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
}`,
        },
      },
    ],
  ),
  guide(
    "how-to-merge-cells-in-html-tables",
    "How to Merge Cells in HTML Tables",
    "Use colspan to span columns and rowspan to span rows, then keep the remaining cells aligned.",
    "2024-07-20",
    "advanced-tables",
    "Advanced tables",
    [
      {
        heading: "Span columns with colspan",
        paragraphs: [
          "colspan tells a cell to occupy more than one column in the same row. The following cells in that row should account for the skipped columns.",
        ],
        code: { language: "html", code: `<th colspan="2">Contact</th>` },
      },
      {
        heading: "Span rows with rowspan",
        paragraphs: [
          "rowspan stretches a cell downward. Later rows in that span should omit the covered cell.",
        ],
        code: { language: "html", code: `<td rowspan="2">Ada</td>` },
      },
    ],
    { relatedSlugs: ["beginners-guide-to-html-tables"], relatedTagSlugs: ["td", "th"] },
  ),
  guide(
    "how-to-put-two-youtube-videos-side-by-side-in-html",
    "How to Put Two YouTube Videos Side by Side in HTML",
    "Place two embeds in a CSS grid or flex row, and stack them on small screens.",
    "2024-08-02",
    "html-and-css",
    "HTML & CSS",
    [
      {
        heading: "Use layout CSS, not a table",
        paragraphs: [
          "Videos are not tabular data. Use CSS Grid or Flexbox so the two embeds sit in a row on large screens and stack on small ones.",
          "Give each iframe a descriptive title, a 16:9 aspect ratio, and a width of 100% so the videos scale with the column.",
        ],
      },
      {
        heading: "HTML for two embeds",
        paragraphs: [
          "Wrap the iframes in a shared container. The titles below describe the videos; replace the embed IDs with your own.",
        ],
        code: {
          language: "html",
          filename: "index.html",
          code: `<div class="videos">
  <iframe
    src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ"
    title="First demonstration video"
    loading="lazy"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowfullscreen
  ></iframe>
  <iframe
    src="https://www.youtube-nocookie.com/embed/jNQXAC9IVRw"
    title="Second demonstration video"
    loading="lazy"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowfullscreen
  ></iframe>
</div>`,
        },
      },
      {
        heading: "CSS Grid and aspect ratio",
        paragraphs: [
          "Two equal columns come from repeat(2, minmax(0, 1fr)). minmax(0, 1fr) keeps long embed URLs from stretching the page. aspect-ratio: 16 / 9 keeps height in proportion without calculating pixel values.",
        ],
        code: {
          language: "css",
          filename: "styles.css",
          highlightLines: [2, 3, 10],
          code: `.videos {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.videos iframe {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  border: 0;
}

@media (max-width: 700px) {
  .videos {
    grid-template-columns: 1fr;
  }
}`,
        },
        callout: {
          tone: "tip",
          heading: "Tip",
          text: "Use aspect-ratio: 16 / 9 to keep consistent video dimensions without calculating individual pixel heights.",
        },
      },
      {
        heading: "Responsive result",
        paragraphs: [
          "The preview below uses local placeholders so this page does not load YouTube while you read. Switch to HTML to copy the real embed markup, then try Mobile to see the columns stack.",
        ],
        example: {
          exampleId: "youtube-side-by-side",
          title: "Two videos side by side",
          description: "CSS Grid places the embeds in two columns, then one column below 700px.",
          responsive: true,
          caption:
            "Preview placeholders stand in for YouTube. Copy the HTML tab for the implementation you can paste into a page.",
        },
        callout: {
          tone: "mistake",
          heading: "Common mistake",
          text: "Avoid using HTML tables to position videos side by side. Use CSS Grid or Flexbox to control the layout.",
        },
      },
    ],
    { relatedSlugs: ["how-to-bold-and-underline-in-html", "how-to-fix-dead-images-in-html"] },
  ),
  guide(
    "html-table-borders",
    "HTML Table Borders — A Complete Guide",
    "Control table borders with CSS: collapse, spacing, color, and which edges to draw.",
    "2024-08-16",
    "table-styling",
    "Table styling",
    [
      {
        heading: "Prefer CSS over the border attribute",
        paragraphs: [
          "Set border on the table and cells, then choose collapse or separate. Collapse draws a single shared line. Separate lets you use border-spacing.",
        ],
        code: {
          language: "css",
          code: `table {
  border-collapse: collapse;
}
th, td {
  border: 1px solid #dededf;
}`,
        },
      },
      {
        heading: "Style only the edges you need",
        paragraphs: [
          "Horizontal rules are often enough. You can remove vertical borders while keeping row separators for a quieter table.",
        ],
      },
    ],
  ),
];
