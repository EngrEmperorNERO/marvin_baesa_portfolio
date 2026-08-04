import { useEffect } from "react";

import { site } from "@/data/site";

interface DocumentMetadataOptions {
  title: string;
  description: string;
  canonicalPath?: string | null;
  noIndex?: boolean;
  type?: "website" | "article";
}

const upsertMeta = (selector: string, attributes: Record<string, string>) => {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  const created = !element;

  if (!element) {
    element = document.createElement("meta");
    document.head.appendChild(element);
  }

  const previousAttributes = Object.fromEntries(
    Object.keys(attributes).map((attribute) => [attribute, element?.getAttribute(attribute)]),
  );

  Object.entries(attributes).forEach(([attribute, value]) => element?.setAttribute(attribute, value));

  return () => {
    if (created) {
      element?.remove();
      return;
    }

    Object.entries(previousAttributes).forEach(([attribute, value]) => {
      if (value === null) element?.removeAttribute(attribute);
      else element?.setAttribute(attribute, value);
    });
  };
};

const upsertCanonical = (href: string | null) => {
  const existing = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  const previousHref = existing?.href;

  if (href === null) {
    existing?.remove();
    return () => {
      if (existing && previousHref) {
        existing.href = previousHref;
        document.head.appendChild(existing);
      }
    };
  }

  const element = existing ?? document.createElement("link");
  if (!existing) {
    element.rel = "canonical";
    document.head.appendChild(element);
  }
  element.href = href;

  return () => {
    if (!existing) element.remove();
    else if (previousHref) existing.href = previousHref;
  };
};

export const useDocumentMetadata = ({
  title,
  description,
  canonicalPath,
  noIndex = false,
  type = "website",
}: DocumentMetadataOptions) => {
  useEffect(() => {
    const previousTitle = document.title;
    const resolvedPath = canonicalPath === undefined ? window.location.pathname : canonicalPath;
    const canonicalUrl = resolvedPath === null ? null : new URL(resolvedPath, site.url).toString();
    const openGraphUrl = new URL(window.location.pathname, site.url).toString();
    const restore = [
      upsertMeta('meta[name="description"]', { name: "description", content: description }),
      upsertMeta('meta[property="og:title"]', { property: "og:title", content: title }),
      upsertMeta('meta[property="og:description"]', { property: "og:description", content: description }),
      upsertMeta('meta[property="og:type"]', { property: "og:type", content: type }),
      upsertMeta('meta[property="og:url"]', { property: "og:url", content: openGraphUrl }),
      upsertMeta('meta[name="twitter:card"]', { name: "twitter:card", content: "summary" }),
      upsertMeta('meta[name="twitter:title"]', { name: "twitter:title", content: title }),
      upsertMeta('meta[name="twitter:description"]', { name: "twitter:description", content: description }),
      upsertMeta('meta[name="twitter:site"]', { name: "twitter:site", content: site.twitterHandle }),
      upsertMeta('meta[name="robots"]', {
        name: "robots",
        content: noIndex ? "noindex, nofollow" : "index, follow",
      }),
      upsertCanonical(canonicalUrl),
    ];

    document.title = title;

    return () => {
      document.title = previousTitle;
      restore.reverse().forEach((restoreMetadata) => restoreMetadata());
    };
  }, [canonicalPath, description, noIndex, title, type]);
};
