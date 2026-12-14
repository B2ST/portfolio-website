// Renders the app to static HTML and injects it, plus structured data, into dist/index.html.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://tidestudio.vercel.app/";

const { render, FAQ, PLANS, CARE, BRAND, PHONE_TEL } = await import(
  pathToFileURL(path.join(root, "dist-ssr/entry-server.js")).href
);

const toNumber = (price) => Number(price.replace(/[^0-9.]/g, ""));

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": SITE + "#business",
    name: BRAND,
    url: SITE,
    image: SITE + "og.png",
    logo: SITE + "favicon.svg",
    description:
      "A one-person web design studio on the Gold Coast building fast, mobile-friendly websites for cafés, tradies and local businesses, with fixed prices from $1,100.",
    telephone: PHONE_TEL,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Gold Coast",
      addressRegion: "QLD",
      addressCountry: "AU",
    },
    areaServed: [
      { "@type": "City", name: "Gold Coast" },
      { "@type": "AdministrativeArea", name: "South East Queensland" },
    ],
    knowsAbout: [
      "Web design",
      "Small business websites",
      "Local SEO",
      "Online booking systems",
      "Website maintenance",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Website packages",
      itemListElement: [
        ...PLANS.map((p) => ({
          "@type": "Offer",
          name: `${p.name} website`,
          description: p.blurb,
          priceSpecification: {
            "@type": "PriceSpecification",
            minPrice: toNumber(p.price),
            priceCurrency: "AUD",
          },
        })),
        ...CARE.map((c) => ({
          "@type": "Offer",
          name: `${c.name} plan`,
          description: c.text,
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: toNumber(c.price),
            priceCurrency: "AUD",
            unitCode: "MON",
            unitText: "month",
          },
        })),
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

const file = path.join(root, "dist/index.html");
let html = fs.readFileSync(file, "utf8");
if (!html.includes('<div id="root"></div>')) throw new Error("root placeholder not found");
html = html
  .replace('<div id="root"></div>', `<div id="root">${render()}</div>`)
  .replace(
    "</head>",
    // Escape "<" so the JSON can never close the script tag early.
    `  <script type="application/ld+json">${JSON.stringify(structuredData).replace(/</g, "\\u003c")}</script>\n  </head>`
  );
fs.writeFileSync(file, html);
fs.rmSync(path.join(root, "dist-ssr"), { recursive: true, force: true });
console.log("prerendered dist/index.html");
