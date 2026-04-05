export default function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: "Venetto Burger",
    description: "Čerstvé burgery, tortilly, přílohy a omáčky. Rozvoz po Novém Bydžově a okolí.",
    url: "https://venettoburger.cz",
    telephone: "+420607741803",
    image: "https://venettoburger.cz/hotpicture.png",
    logo: "https://venettoburger.cz/logo.png",
    priceRange: "$$",
    servesCuisine: ["American", "Burgers", "Fast Food"],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Nový Bydžov",
      addressRegion: "Královéhradecký kraj",
      addressCountry: "CZ",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 50.2407,
      longitude: 15.4903,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Menu",
      itemListElement: [
        {
          "@type": "OfferCatalog",
          name: "Burgery",
          description: "Klasické i speciální burgery z čerstvého masa",
        },
        {
          "@type": "OfferCatalog",
          name: "Tortilly",
          description: "Chicken wrap, chilli tortilla, bacon tortilla a další",
        },
        {
          "@type": "OfferCatalog",
          name: "Přílohy",
          description: "Hranolky, cibuláky, BBQ Hot Wings, Chicken Strips",
        },
      ],
    },
    potentialAction: {
      "@type": "OrderAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://venettoburger.cz/#objednavka",
        actionPlatform: [
          "http://schema.org/DesktopWebPlatform",
          "http://schema.org/MobileWebPlatform",
        ],
      },
      deliveryMethod: ["http://purl.org/goodrelations/v1#DeliveryModeOwnFleet"],
    },
    sameAs: [
      "https://www.facebook.com/venettoburger",
      "https://www.instagram.com/venettoburger",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
