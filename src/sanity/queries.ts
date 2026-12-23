import { defineQuery } from "next-sanity";

const articleCardProjection = `
  "slug": slug.current,
  title,
  description,
  "author": author->name,
  "authorTitle": author->title,
  "authorBio": author->bio,
  publishedAt,
  updatedAt,
  "categories": categories[]->{ title, "slug": slug.current },
  "relatedSlugs": related[]->slug.current,
  "plainText": pt::text(body)
`;

export const articlesQuery = defineQuery(`
  *[_type == "article" && defined(slug.current)] | order(publishedAt desc) {
    ${articleCardProjection}
  }
`);

export const featuredHomepageArticlesQuery = defineQuery(`
  *[_type == "homePage"][0]{
    "articles": featuredArticles[]->{
      ${articleCardProjection}
    }
  }
`);

export const htmlTagsQuery = defineQuery(`
  *[_type == "htmlTag" && defined(slug.current)] {
    "slug": slug.current,
    title,
    displayName,
    category,
    summary,
    directorySummary,
    definition
  }
`);

export const htmlTagBySlugQuery = defineQuery(`
  *[_type == "htmlTag" && slug.current == $slug][0] {
    "slug": slug.current,
    title,
    displayName,
    category,
    summary,
    directorySummary,
    definition,
    syntax,
    accessibility,
    commonMistakes,
    "primaryExampleId": primaryExample->slug.current,
    "relatedSlugs": relatedElements[]->slug.current,
    "relatedArticleSlugs": relatedArticles[]->slug.current,
    body[]{
      ...,
      _type == "interactiveExample" => {
        ...,
        "exampleId": example->slug.current
      }
    }
  }
`);

export const articleBySlugQuery = defineQuery(`
  *[_type == "article" && slug.current == $slug][0] {
    "slug": slug.current,
    title,
    description,
    "author": author->name,
    "authorTitle": author->title,
    "authorBio": author->bio,
    "authorImage": author->image.asset->url,
    "authorWebsite": author->website,
    "socialLinks": author->socialLinks[]{ label, href },
    publishedAt,
    updatedAt,
    cta,
    seo {
      title,
      description,
      canonicalPath,
      "ogImageUrl": ogImage.asset->url
    },
    "featuredImageUrl": featuredImage.asset->url,
    "featuredImageAlt": featuredImage.alt,
    "categories": categories[]->{ title, "slug": slug.current },
    "relatedSlugs": related[]->slug.current,
    "relatedTagSlugs": relatedElements[]->slug.current,
    "relatedPropertySlugs": relatedProperties[]->slug.current,
    tocLabels,
    "plainText": pt::text(body),
    body[]{
      ...,
      markDefs[]{
        ...,
        _type == "internalLink" => {
          ...,
          "href": select(
            reference->_type == "htmlTag" => "/tags/" + reference->slug.current,
            reference->_type == "htmlAttribute" => "/attributes/" + reference->slug.current,
            reference->_type == "cssProperty" => "/properties/" + reference->slug.current,
            reference->_type == "article" => "/blog/" + reference->slug.current,
            null
          )
        }
      },
      _type == "interactiveExample" => {
        ...,
        "exampleId": example->slug.current
      },
      _type == "imageWithAlt" => {
        ...,
        "url": asset->url,
        "width": asset->metadata.dimensions.width,
        "height": asset->metadata.dimensions.height
      }
    }
  }
`);
