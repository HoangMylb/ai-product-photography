const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "#nguyen-hoang-my",
      name: "Nguyen Hoang My",
      jobTitle: "AI product photographer",
      image: "/img/nguyen-hoang-my.webp",
      knowsAbout: [
        "AI product photography",
        "Skincare product photos",
        "Perfume product photos",
        "Handbag product photos",
      ],
      sameAs: ["https://www.fiverr.com/nguyenmylb85"],
    },
    {
      "@type": "ProfessionalService",
      "@id": "#service",
      name: "AI Product Photography by Nguyen Hoang My",
      description:
        "Styled AI product images for skincare, perfume and handbag brands, made from one photo of the client's product.",
      image: "/img/radiant-vitamin-c-serum.webp",
      founder: { "@id": "#nguyen-hoang-my" },
      areaServed: "Worldwide",
      priceRange: "$15 - $95",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "AI product photo packages",
        itemListElement: [
          {
            "@type": "Offer",
            name: "Basic: 5 AI product images, 2-day delivery",
            price: "15",
            priceCurrency: "USD",
            url: "https://www.fiverr.com/nguyenmylb85/create-realistic-ai-skincare-product-photos-for-your-beauty-brand",
          },
          {
            "@type": "Offer",
            name: "Standard: 10 AI product images, 3-day delivery",
            price: "45",
            priceCurrency: "USD",
            url: "https://www.fiverr.com/nguyenmylb85/create-realistic-ai-skincare-product-photos-for-your-beauty-brand",
          },
          {
            "@type": "Offer",
            name: "Premium: 15 AI product images with a seasonal concept, 5-day delivery",
            price: "95",
            priceCurrency: "USD",
            url: "https://www.fiverr.com/nguyenmylb85/create-realistic-ai-skincare-product-photos-for-your-beauty-brand",
          },
        ],
      },
    },
    {
      "@type": "Service",
      name: "AI skincare product photos",
      serviceType: "AI product photography",
      provider: { "@id": "#nguyen-hoang-my" },
      offers: {
        "@type": "Offer",
        price: "15",
        priceCurrency: "USD",
        url: "https://www.fiverr.com/nguyenmylb85/create-realistic-ai-skincare-product-photos-for-your-beauty-brand",
      },
    },
    {
      "@type": "Service",
      name: "AI perfume product photos",
      serviceType: "AI product photography",
      provider: { "@id": "#nguyen-hoang-my" },
      offers: {
        "@type": "Offer",
        price: "15",
        priceCurrency: "USD",
        url: "https://www.fiverr.com/nguyenmylb85/create-luxury-ai-perfume-product-photos-for-your-fragrance-brand",
      },
    },
    {
      "@type": "Service",
      name: "AI handbag product photos",
      serviceType: "AI product photography",
      provider: { "@id": "#nguyen-hoang-my" },
      offers: {
        "@type": "Offer",
        price: "15",
        priceCurrency: "USD",
        url: "https://www.fiverr.com/nguyenmylb85/create-luxury-ai-handbag-product-photos-for-your-fashion-brand",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Are these product photos AI-generated?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Every image on this page and every delivery is AI-generated. Your real product photo is the starting point; the scene, light and props around it are made with AI.",
          },
        },
        {
          "@type": "Question",
          name: "Do I need to ship my product?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. You send one clear digital photo through Fiverr. A phone photo or a supplier packshot works.",
          },
        },
        {
          "@type": "Question",
          name: "Will my product still look like my product?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. The shape, colour, label and details stay true to your photo. Only the background, surface, props and light change.",
          },
        },
        {
          "@type": "Question",
          name: "What do you need for my product photos?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "One clear, front-facing photo and a note on the mood you want: warm, dark, minimal or seasonal.",
          },
        },
        {
          "@type": "Question",
          name: "Can you make a seasonal set?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. A seasonal concept, such as Christmas or Valentine's Day, is part of the Premium package.",
          },
        },
      ],
    },
  ],
};

export default function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
