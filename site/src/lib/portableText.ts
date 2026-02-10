import { toHTML } from "@portabletext/to-html";
import { urlFor } from "./sanityImage";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function renderPortableText(value: unknown) {
  if (!value) {
    return "";
  }

  return toHTML(value, {
    components: {
      types: {
        image: ({ value }) => {
          const alt = typeof value?.alt === "string" ? value.alt : "";
          const caption = typeof value?.caption === "string" ? value.caption : "";
          const url = urlFor(value).width(1600).url();

          const captionMarkup = caption
            ? `<figcaption class=\"text-sm text-muted mt-3\">${escapeHtml(caption)}</figcaption>`
            : "";

          return `<figure class=\"my-8\"><img src=\"${url}\" alt=\"${escapeHtml(alt)}\" loading=\"lazy\" decoding=\"async\"/>${captionMarkup}</figure>`;
        }
      },
      marks: {
        link: ({ children, value }) => {
          const href = typeof value?.href === "string" ? value.href : "#";
          const rel = href.startsWith("http") ? "noopener noreferrer" : "";
          return `<a href=\"${escapeHtml(href)}\" rel=\"${rel}\">${children}</a>`;
        }
      }
    }
  });
}
