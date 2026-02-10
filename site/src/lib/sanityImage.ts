import imageUrlBuilder from "@sanity/image-url";
import client from "./sanityClient";

const builder = imageUrlBuilder(client);

export function urlFor(source: unknown) {
  return builder.image(source).auto("format");
}

export function buildSrcSet(source: unknown, widths = [400, 800, 1200, 1600]) {
  if (!source) {
    return "";
  }

  return widths
    .map((width) => `${urlFor(source).width(width).url()} ${width}w`)
    .join(", ");
}
