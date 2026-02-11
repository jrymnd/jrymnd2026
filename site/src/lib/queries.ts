import groq from "groq";

export const siteSettingsQuery = groq`
  *[_type == "siteSettings"][0]{
    title,
    bio,
    socialLinks,
    homeSectionProjects{
      sectionOneProject->{
        _id,
        title,
        slug,
        gallery[]{
          _key,
          "title": select(_type == "reference" => @->title, true => title),
          "image": select(_type == "reference" => @->image, true => @),
          "alt": select(_type == "reference" => @->alt, true => alt),
          "caption": select(_type == "reference" => @->caption, true => caption),
          "tags": select(_type == "reference" => @->tags, true => tags)
        }
      },
      sectionTwoProject->{
        _id,
        title,
        slug,
        gallery[]{
          _key,
          "title": select(_type == "reference" => @->title, true => title),
          "image": select(_type == "reference" => @->image, true => @),
          "alt": select(_type == "reference" => @->alt, true => alt),
          "caption": select(_type == "reference" => @->caption, true => caption),
          "tags": select(_type == "reference" => @->tags, true => tags)
        }
      },
      sectionThreeProject->{
        _id,
        title,
        slug,
        gallery[]{
          _key,
          "title": select(_type == "reference" => @->title, true => title),
          "image": select(_type == "reference" => @->image, true => @),
          "alt": select(_type == "reference" => @->alt, true => alt),
          "caption": select(_type == "reference" => @->caption, true => caption),
          "tags": select(_type == "reference" => @->tags, true => tags)
        }
      },
      sectionFourProject->{
        _id,
        title,
        slug,
        gallery[]{
          _key,
          "title": select(_type == "reference" => @->title, true => title),
          "image": select(_type == "reference" => @->image, true => @),
          "alt": select(_type == "reference" => @->alt, true => alt),
          "caption": select(_type == "reference" => @->caption, true => caption),
          "tags": select(_type == "reference" => @->tags, true => tags)
        }
      },
      sectionFiveProject->{
        _id,
        title,
        slug,
        gallery[]{
          _key,
          "title": select(_type == "reference" => @->title, true => title),
          "image": select(_type == "reference" => @->image, true => @),
          "alt": select(_type == "reference" => @->alt, true => alt),
          "caption": select(_type == "reference" => @->caption, true => caption),
          "tags": select(_type == "reference" => @->tags, true => tags)
        }
      },
      sectionSixProject->{
        _id,
        title,
        slug,
        gallery[]{
          _key,
          "title": select(_type == "reference" => @->title, true => title),
          "image": select(_type == "reference" => @->image, true => @),
          "alt": select(_type == "reference" => @->alt, true => alt),
          "caption": select(_type == "reference" => @->caption, true => caption),
          "tags": select(_type == "reference" => @->tags, true => tags)
        }
      }
    },
    fallbackProjects: *[_type == "project"] | order(_createdAt desc)[0...12]{
      _id,
      title,
      slug,
      gallery[]{
        _key,
        "title": select(_type == "reference" => @->title, true => title),
        "image": select(_type == "reference" => @->image, true => @),
        "alt": select(_type == "reference" => @->alt, true => alt),
        "caption": select(_type == "reference" => @->caption, true => caption),
        "tags": select(_type == "reference" => @->tags, true => tags)
      }
    }
  }
`;

export const homeProjectsQuery = groq`
  *[_type == "project"] | order(_createdAt desc)[0...4]{
    _id,
    title,
    slug,
    coverImage
  }
`;

export const latestPostsQuery = groq`
  *[_type == "post"] | order(publishedAt desc)[0...3]{
    _id,
    title,
    slug,
    publishedAt,
    heroImage
  }
`;

export const projectsQuery = groq`
  *[_type == "project"] | order(_createdAt desc){
    _id,
    title,
    slug,
    coverImage
  }
`;

export const projectBySlugQuery = groq`
  *[_type == "project" && slug.current == $slug][0]{
    title,
    slug,
    coverImage,
    gallery[]{
      _key,
      "title": select(_type == "reference" => @->title, true => title),
      "image": select(_type == "reference" => @->image, true => @),
      "alt": select(_type == "reference" => @->alt, true => alt),
      "caption": select(_type == "reference" => @->caption, true => caption),
      "tags": select(_type == "reference" => @->tags, true => tags)
    },
    body
  }
`;

export const postsQuery = groq`
  *[_type == "post"] | order(publishedAt desc){
    _id,
    title,
    slug,
    publishedAt,
    heroImage
  }
`;

export const postBySlugQuery = groq`
  *[_type == "post" && slug.current == $slug][0]{
    title,
    slug,
    publishedAt,
    heroImage,
    body
  }
`;

export const photosQuery = groq`
  *[_type == "photo"] | order(_createdAt desc)[0...60]{
    _id,
    title,
    image,
    alt,
    caption,
    tags
  }
`;

export const pageBySlugQuery = groq`
  *[_type == "page" && slug.current == $slug][0]{
    title,
    slug,
    sections
  }
`;
