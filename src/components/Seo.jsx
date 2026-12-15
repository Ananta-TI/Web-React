import { useEffect } from "react";

const SITE_URL = "https://ananta-ti.vercel.app";
const DEFAULT_TITLE = "Ananta Firdaus — Web Developer & UI/UX Designer | Ananta-TI";
const DEFAULT_DESCRIPTION =
  "Portofolio resmi Ananta Firdaus (Ananta-TI), mahasiswa Teknik Informatika Politeknik Caltex Riau. Membangun web modern dengan React & Laravel, desain UI/UX, dan animasi interaktif.";
const DEFAULT_IMAGE = `${SITE_URL}/img/og-image.jpg`;

// Cari tag yang sudah ada di <head>; buat baru hanya kalau belum ada.
function upsertMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

export default function Seo({
  title,
  description = DEFAULT_DESCRIPTION,
  path = "/",
  image = DEFAULT_IMAGE,
  noindex = false,
}) {
  useEffect(() => {
    const fullTitle = title ? `${title} | Ananta Firdaus` : DEFAULT_TITLE;
    const socialTitle = title
      ? `${title} — Ananta Firdaus`
      : "Ananta Firdaus — Web Developer & UI/UX Designer";
    const url = `${SITE_URL}${path}`;

    document.title = fullTitle;

    upsertMeta("name", "description", description);
    upsertMeta("name", "robots", noindex ? "noindex, follow" : "index, follow");

    upsertMeta("property", "og:title", socialTitle);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:url", url);
    upsertMeta("property", "og:image", image);

    upsertMeta("name", "twitter:title", socialTitle);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", image);

    upsertCanonical(url);
  }, [title, description, path, image, noindex]);

  return null;
}
