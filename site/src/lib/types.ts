export type Slug = {
  current: string;
};

export type ImageAsset = {
  _type: "image";
  asset?: {
    _ref?: string;
    _type?: "reference";
  };
  alt?: string;
  caption?: string;
};

export type SocialLink = {
  label: string;
  url: string;
};

export type SiteSettings = {
  title: string;
  bio?: string;
  socialLinks?: SocialLink[];
};

export type Photo = {
  _id?: string;
  _key?: string;
  title?: string;
  image?: ImageAsset;
  alt?: string;
  caption?: string;
  tags?: string[];
};

export type Project = {
  _id: string;
  title: string;
  slug: Slug;
  coverImage?: ImageAsset;
  gallery?: Photo[];
  body?: unknown[];
};

export type Post = {
  _id: string;
  title: string;
  slug: Slug;
  publishedAt?: string;
  heroImage?: ImageAsset;
  body?: unknown[];
};

export type Page = {
  title: string;
  slug: Slug;
  sections?: unknown[];
};

export type StoreProduct = {
  id: string;
  name: string;
  price: string;
  description: string[];
  shipping: string[];
  policies: string[];
  paymentLink: string;
};
