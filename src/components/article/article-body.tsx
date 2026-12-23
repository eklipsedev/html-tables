import type { Article, ArticleBlock } from "@/lib/content/types";
import { InteractiveCodeExample } from "@/components/docs/interactive-code-example";
import { ArticleHeading } from "./article-heading";
import { CodeBlock } from "./code-block";
import { EditorialCallout } from "./editorial-callout";
import { PortableTextBody } from "./portable-text";

export async function ArticleBody({
  blocks,
  article,
}: {
  blocks: ArticleBlock[];
  article?: Article;
}) {
  if (article?.portableBody?.length) {
    return <PortableTextBody value={article.portableBody} />;
  }
  const nodes = await Promise.all(
    blocks.map(async (block, index) => {
      switch (block.type) {
        case "paragraph":
          return <p key={index}>{block.text}</p>;
        case "heading": {
          const Tag = block.level === 2 ? "h2" : "h3";
          return (
            <ArticleHeading key={index} as={Tag} id={block.id}>
              {block.text}
            </ArticleHeading>
          );
        }
        case "callout":
          return (
            <EditorialCallout key={index} tone={block.tone} heading={block.heading}>
              {block.text}
            </EditorialCallout>
          );
        case "example":
          return (
            <InteractiveCodeExample
              key={index}
              exampleId={block.exampleId}
              title={block.title}
              description={block.description}
              responsive={block.responsive}
              caption={block.caption}
            />
          );
        case "code":
          return (
            <CodeBlock
              key={index}
              code={block.code}
              language={block.language}
              filename={block.filename}
              highlightLines={block.highlightLines}
              showLineNumbers={block.showLineNumbers}
            />
          );
        default:
          return null;
      }
    }),
  );

  return (
    <div className="article-prose" id="article-body">
      {nodes}
    </div>
  );
}
