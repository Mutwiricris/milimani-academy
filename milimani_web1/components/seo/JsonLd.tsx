import React from "react";

export function JsonLd() {
  const schoolSchema = {
    "@context": "https://schema.org",
    "@type": ["School", "EducationalOrganization", "LocalBusiness"],
    "@id": "https://milimaniacademy.ac.ke/#school",
    name: "Milimani Kitengela Junior Academy",
    alternateName: [
      "Milimani Academy Kitengela",
      "Milimani Junior Academy",
      "Milimani Academy",
    ],
    url: "https://milimaniacademy.ac.ke",
    logo: "https://milimaniacademy.ac.ke/assets/images/logo3.png",
    image: [
      "https://milimaniacademy.ac.ke/milimani-photos/campus-building-wide.jpg",
      "https://milimaniacademy.ac.ke/milimani-photos/main-gate.jpg",
      "https://milimaniacademy.ac.ke/milimani-photos/kindergarten-playground.jpg",
      "https://milimaniacademy.ac.ke/milimani-photos/transport-fleet-buses.jpg",
      "https://milimaniacademy.ac.ke/milimani-photos/jss-science-lab.jpg",
      "https://milimaniacademy.ac.ke/milimani-photos/national-chess-champions.jpg",
      "https://milimaniacademy.ac.ke/milimani-photos/digital-coding-lab.jpg",
      "https://milimaniacademy.ac.ke/milimani-photos/school-library.jpg",
    ],
    description:
      "Milimani Kitengela Junior Academy is a leading private school in Kitengela, Kajiado County, Kenya. Offering holistic, child-centred Competency-Based Curriculum (CBC) from Reception Class (3 years+), Kindergarten (PP1 & PP2), Primary School (Grade 1-6), to Junior Secondary School (Grade 7-9 JSS).",
    telephone: "+254112792933",
    email: "milimanijuniorkitengela@gmail.com",
    priceRange: "$$",
    currenciesAccepted: "KES",
    paymentAccepted: "Cash, M-Pesa, Bank Transfer",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Next to Milimani Area, off Namanga Road",
      addressLocality: "Kitengela",
      addressRegion: "Kajiado County",
      postalCode: "00242",
      addressCountry: "KE",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -1.4727,
      longitude: 36.9583,
    },
    hasMap: "https://maps.google.com/?q=Kitengela,Kajiado+County,Kenya",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
        ],
        opens: "07:30",
        closes: "16:30",
      },
    ],
    areaServed: [
      {
        "@type": "City",
        name: "Kitengela",
      },
      {
        "@type": "AdministrativeArea",
        name: "Kajiado County",
      },
      {
        "@type": "City",
        name: "Athi River",
      },
      {
        "@type": "AdministrativeArea",
        name: "Nairobi Metropolitan Area",
      },
    ],
    makesOffer: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Course",
          name: "Reception Class & Early Childhood (Age 3+)",
          description:
            "Play-based early learning with no mandatory school uniform for 3-year-olds in Kitengela.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Course",
          name: "Kindergarten CBC (PP1 & PP2)",
          description:
            "Pre-primary literacy, numeracy, psychomotor, and creative arts.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Course",
          name: "Primary School CBC (Grade 1 - 6)",
          description:
            "Holistic primary education focusing on academic excellence, STEM, digital literacy, and moral character.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Course",
          name: "Junior Secondary School JSS (Grade 7 - 9)",
          description:
            "State-of-the-art science laboratories and digital computer labs for Junior Secondary pathways.",
        },
      },
    ],
    amenityFeature: [
      {
        "@type": "LocationFeatureSpecification",
        name: "Modern Science & STEM Laboratory",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Digital ICT & Computer Hub",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "School Bus Transport Fleet",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Kindergarten Adventure Play Park",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Full-Size Sports Field & Football Pitch",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Official Bully-Free School Zone",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "National Chess Championship Program",
        value: true,
      },
    ],
    sameAs: [
      "https://milimaniacademy.ac.ke",
    ],
  };

  const imageGallerySchema = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: "Milimani Kitengela Junior Academy Campus Photos",
    description:
      "Authentic photographs of the modern campus, classroom blocks, STEM laboratories, bus fleet, play parks, and sports fields at Milimani Kitengela Junior Academy.",
    url: "https://milimaniacademy.ac.ke/gallery",
    image: [
      {
        "@type": "ImageObject",
        contentUrl:
          "https://milimaniacademy.ac.ke/milimani-photos/campus-building-wide.jpg",
        name: "Milimani Kitengela Junior Academy Modern Tuition Complex",
        caption:
          "Spacious multi-storey tuition block and classrooms at Milimani Kitengela Junior Academy, Kitengela.",
        contentLocation: "Kitengela, Kajiado County, Kenya",
      },
      {
        "@type": "ImageObject",
        contentUrl:
          "https://milimaniacademy.ac.ke/milimani-photos/main-gate.jpg",
        name: "Milimani Kitengela Junior Academy Main Campus Gate",
        caption:
          "Gated, secure 24/7 monitored main entrance at Milimani Kitengela Junior Academy.",
        contentLocation: "Kitengela, Kajiado County, Kenya",
      },
      {
        "@type": "ImageObject",
        contentUrl:
          "https://milimaniacademy.ac.ke/milimani-photos/kindergarten-playground.jpg",
        name: "Milimani Kitengela Junior Academy Kindergarten Play Park",
        caption:
          "Early childhood outdoor play park with colorful adventure slides and climbing frames.",
        contentLocation: "Kitengela, Kajiado County, Kenya",
      },
      {
        "@type": "ImageObject",
        contentUrl:
          "https://milimaniacademy.ac.ke/milimani-photos/transport-fleet-buses.jpg",
        name: "Milimani Kitengela Junior Academy School Bus Fleet",
        caption:
          "Dedicated school buses and vans providing safe student transit across Kitengela and environs.",
        contentLocation: "Kitengela, Kajiado County, Kenya",
      },
      {
        "@type": "ImageObject",
        contentUrl:
          "https://milimaniacademy.ac.ke/milimani-photos/jss-science-lab.jpg",
        name: "Milimani Kitengela Junior Academy JSS Science Laboratory",
        caption:
          "Junior Secondary STEM chemistry, physics, and biology practical laboratory.",
        contentLocation: "Kitengela, Kajiado County, Kenya",
      },
      {
        "@type": "ImageObject",
        contentUrl:
          "https://milimaniacademy.ac.ke/milimani-photos/national-chess-champions.jpg",
        name: "Milimani Kitengela Junior Academy National Chess Champions",
        caption:
          "Milimani learners competing and winning trophies at the Kenya National Chess Championship.",
        contentLocation: "Kitengela, Kajiado County, Kenya",
      },
      {
        "@type": "ImageObject",
        contentUrl:
          "https://milimaniacademy.ac.ke/milimani-photos/digital-coding-lab.jpg",
        name: "Milimani Kitengela Junior Academy Digital ICT Hub",
        caption:
          "Digital literacy workstations and Scratch coding for primary and JSS students.",
        contentLocation: "Kitengela, Kajiado County, Kenya",
      },
      {
        "@type": "ImageObject",
        contentUrl:
          "https://milimaniacademy.ac.ke/milimani-photos/bully-free-zone.jpg",
        name: "Milimani Kitengela Junior Academy Bully-Free Safe Haven Sign",
        caption:
          "Official school sign declaring Milimani Kitengela Junior Academy a Bully Free Zone.",
        contentLocation: "Kitengela, Kajiado County, Kenya",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schoolSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(imageGallerySchema) }}
      />
    </>
  );
}
