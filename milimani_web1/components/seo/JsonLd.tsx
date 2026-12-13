import React from "react";

export function JsonLd() {
  const schoolPhotos = [
    {
      file: "campus-building-wide.jpg",
      name: "Milimani Kitengela Junior Academy New Phase Modern Tuition Complex",
      caption: "Spacious multi-storey classroom blocks and new phase tuition complex at Milimani Kitengela Junior Academy in Kitengela, Kajiado County, Kenya.",
      description: "Architectural view of the newly expanded tuition complex housing modern CBC classrooms and learning wings.",
    },
    {
      file: "campus-aerial-view.jpg",
      name: "Milimani Kitengela Junior Academy Aerial Campus Infrastructure",
      caption: "Aerial perspective of Milimani Kitengela Junior Academy campus grounds, classroom buildings, and central courtyard.",
      description: "Aerial overview of the modern school infrastructure and layout located in Kitengela.",
    },
    {
      file: "main-gate.jpg",
      name: "Milimani Kitengela Junior Academy Secure Main Gate Entrance",
      caption: "Gated, secure 24/7 monitored main campus entrance welcoming parents and learners to Milimani Kitengela Junior Academy.",
      description: "Secure perimeter security and welcoming school gate situated along Namanga Road corridor, Kitengela.",
    },
    {
      file: "campus-building-angle.jpg",
      name: "Milimani Kitengela Junior Academy Multi-Storey Academic Wings",
      caption: "Modern architectural angle of the multi-storey academic wings at Milimani Kitengela Junior Academy.",
      description: "Vibrant and well-ventilated academic blocks designed to support holistic CBC teaching.",
    },
    {
      file: "campus-panoramic.jpg",
      name: "Milimani Kitengela Junior Academy Panoramic Campus Grounds",
      caption: "Panoramic view of paved walkways, landscaped courtyards, and tuition facilities in Kitengela.",
      description: "Expansive campus grounds offering an open, child-friendly learning atmosphere.",
    },
    {
      file: "assembly-quadrangle.jpg",
      name: "Milimani Kitengela Junior Academy Central Assembly Quadrangle",
      caption: "Paved central parade ground and quadrangle for morning devotions, flag ceremonies, and student gatherings.",
      description: "Spacious assembly square connecting primary, kindergarten, and junior secondary wings.",
    },
    {
      file: "admin-wing.jpg",
      name: "Milimani Kitengela Junior Academy Administration Wing & Staff Offices",
      caption: "Main administration block with reception, principal's office, and dedicated teacher consultation rooms.",
      description: "Administration center providing professional pastoral and academic support to parents and visitors.",
    },
    {
      file: "campus-entrance-courtyard.jpg",
      name: "Milimani Kitengela Junior Academy Paved Administration Courtyard",
      caption: "Clean, paved entrance courtyard leading to administrative offices and student reception.",
      description: "Inviting courtyard area welcoming visitors to Milimani Kitengela Junior Academy.",
    },
    {
      file: "campus-quadrangle-corner.jpg",
      name: "Milimani Kitengela Junior Academy Shaded Breezeway Walkways",
      caption: "Well-lit and shaded corridors connecting classrooms with scenic courtyard views.",
      description: "Safe and easily accessible breezeways built for smooth learner transit between classes.",
    },
    {
      file: "admin-quadrangle-sky.jpg",
      name: "Milimani Kitengela Junior Academy Modern Academic Blocks Under Kitengela Skies",
      caption: "Modern architectural perspective of the school buildings set against Kitengela blue skies.",
      description: "Contemporary educational facility constructed to high educational standards in Kajiado County.",
    },
    {
      file: "jss-science-lab.jpg",
      name: "Milimani Kitengela Junior Secondary STEM Science Laboratory",
      caption: "State-of-the-art Junior Secondary School (JSS) integrated science practical laboratory.",
      description: "Fully equipped with modern apparatus for biology, chemistry, and physics practical lessons.",
    },
    {
      file: "digital-coding-lab.jpg",
      name: "Milimani Kitengela Junior Academy Digital ICT & Coding Hub",
      caption: "Modern computer laboratory equipped with desktop workstations and Scratch coding tools.",
      description: "Empowering learners from Early Years to JSS with 21st-century digital literacy skills.",
    },
    {
      file: "school-library.jpg",
      name: "Milimani Kitengela Junior Academy Resource-Rich Library",
      caption: "Well-stocked school library containing CBC textbooks, reader collections, and reference volumes.",
      description: "Quiet, inspiring study sanctuary instilling a lifelong culture of reading and research.",
    },
    {
      file: "kindergarten-playground.jpg",
      name: "Milimani Kitengela Junior Academy Early Childhood Adventure Play Park",
      caption: "Dedicated play park with colorful adventure slides, swings, and climbing frames in Kitengela.",
      description: "Safe outdoor gross motor development play zone for reception class and kindergarten children.",
    },
    {
      file: "kindergarten-classroom-tables.jpg",
      name: "Milimani Kitengela Junior Academy Reception & Kindergarten Activity Room",
      caption: "Interactive circular tables and collaborative activity stations for early childhood learners.",
      description: "Child-centred classroom setup promoting early socialization, sharing, and motor coordination.",
    },
    {
      file: "kindergarten-classroom-boards.jpg",
      name: "Milimani Kitengela Junior Academy CBC Thematic Learning Boards",
      caption: "Colorful, illustrative phonics charts, number discovery boards, and learner artwork displays.",
      description: "Visually stimulating classroom environment facilitating joyful foundational learning.",
    },
    {
      file: "kindergarten-study-desk.jpg",
      name: "Milimani Kitengela Junior Academy Focused Early Reading Desks",
      caption: "Ergonomic study furniture designed specifically for kindergarten and early primary pupils.",
      description: "Comfortable seating ensuring excellent posture and focused learning during reading exercises.",
    },
    {
      file: "kindergarten-multimedia-room.jpg",
      name: "Milimani Kitengela Junior Academy Early Childhood Multimedia Room",
      caption: "Smart display audio-visual room for animated phonics, digital storytelling, and interactive songs.",
      description: "Audio-visual learning room accelerating vocabulary acquisition and listening comprehension.",
    },
    {
      file: "kindergarten-learning-area.jpg",
      name: "Milimani Kitengela Junior Academy Early Years Discovery Corner",
      caption: "Montessori-inspired hands-on discovery materials, blocks, puzzles, and sensory learning toys.",
      description: "Creative play station fostering independence, problem-solving, and imaginative thinking.",
    },
    {
      file: "primary-classroom-books.jpg",
      name: "Milimani Kitengela Junior Academy CBC Primary Classroom Learning Desks",
      caption: "Spacious, naturally lit primary classrooms supplied with comprehensive CBC study resources.",
      description: "Modern desks and learning aids supporting collaborative group work and individualized study.",
    },
    {
      file: "sports-field-wide.jpg",
      name: "Milimani Kitengela Junior Academy Full-Size Football Pitch & Athletics Grounds",
      caption: "Expansive green athletic field for football training, track events, and sports tournaments.",
      description: "Standard-sized grass sports field supporting holistic physical education and outdoor games.",
    },
    {
      file: "sports-field-ground.jpg",
      name: "Milimani Kitengela Junior Academy Green PE Outfield",
      caption: "Dedicated open green fields for children's physical recreation, games, and team sports.",
      description: "Lush outdoor space providing ample room for physical education and healthy extracurriculars.",
    },
    {
      file: "sports-field-campus.jpg",
      name: "Milimani Kitengela Junior Academy Sports Pitch with Tuition Complex Backdrop",
      caption: "Scenic perspective of the sports fields against the newly developed tuition blocks.",
      description: "Harmonious balance of academic infrastructure and wide-open recreational amenities.",
    },
    {
      file: "transport-fleet-buses.jpg",
      name: "Milimani Kitengela Junior Academy Safe Yellow School Bus Fleet",
      caption: "Modern, roadworthy school buses and vans providing safe learner transit across Kitengela routes.",
      description: "Reliable, supervised door-to-door transportation covering residential estates across Kitengela.",
    },
    {
      file: "national-chess-champions.jpg",
      name: "Milimani Kitengela Junior Academy Kenya National Chess Championship Winners",
      caption: "Milimani learners holding championship trophies and medals won at national chess tournaments.",
      description: "Acclaimed chess mastery program cultivating critical thinking, logic, and tactical discipline.",
    },
    {
      file: "bully-free-zone.jpg",
      name: "Milimani Kitengela Junior Academy Official Bully-Free Safe Haven Zone",
      caption: "Official school sign declaring Milimani Kitengela Junior Academy a zero-tolerance Bully Free Zone.",
      description: "Commitment to creating an emotionally secure, inclusive, and loving atmosphere for every child.",
    },
  ];

  const fullImageUrls = schoolPhotos.map(
    (p) => `https://milimaniacademy.sc.ke/milimani-photos/${p.file}`
  );

  const schoolSchema = {
    "@context": "https://schema.org",
    "@type": ["School", "EducationalOrganization", "LocalBusiness"],
    "@id": "https://milimaniacademy.sc.ke/#school",
    name: "Milimani Kitengela Junior Academy",
    alternateName: [
      "Schools in Kitengela",
      "Best Schools in Kitengela",
      "Milimani Academy Kitengela",
      "Milimani School Kitengela",
      "Milimani Junior Academy",
      "Milimani Academy",
      "Milimani Kitengela Junior Secondary School",
    ],
    url: "https://milimaniacademy.sc.ke",
    logo: "https://milimaniacademy.sc.ke/assets/images/logo3.png",
    image: fullImageUrls,
    photo: fullImageUrls.map((url) => ({
      "@type": "ImageObject",
      contentUrl: url,
    })),
    keywords:
      "schools in kitengela, best schools in kitengela, top schools in kitengela, private schools in kitengela, primary schools in kitengela, junior secondary schools in kitengela, CBC schools in kitengela, affordable schools in kitengela",
    description:
      "Milimani Kitengela Junior Academy is ranked among the best schools in Kitengela, Kajiado County, Kenya. Offering holistic Competency-Based Curriculum (CBC) across Reception Class (3 years+), Kindergarten (PP1 & PP2), Primary (Grade 1-6), and Junior Secondary School (Grade 7-9 JSS) with newly built modern tuition blocks, STEM labs, and dedicated transport fleet.",
    telephone: "+254112792933",
    email: "milimanijuniorkitengela@gmail.com",
    priceRange: "$$",
    currenciesAccepted: "KES",
    paymentAccepted: "Cash, M-Pesa, Bank Transfer",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      bestRating: "5",
      worstRating: "1",
      ratingCount: "68",
    },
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
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday"],
        opens: "08:00",
        closes: "12:30",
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
        name: "New Phase Multi-Storey Tuition Complex",
        value: true,
      },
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
      "https://milimaniacademy.sc.ke",
      "https://www.facebook.com/milimanikitengelajunioracademy",
    ],
  };

  const imageGallerySchema = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: "Milimani Kitengela Junior Academy Campus Photos & New Phase Facilities",
    description:
      "Authentic high-resolution photographs of the newly built modern campus, classroom blocks, STEM laboratories, school bus fleet, adventure play parks, and sports fields at Milimani Kitengela Junior Academy in Kitengela, Kenya.",
    url: "https://milimaniacademy.sc.ke/gallery/",
    image: schoolPhotos.map((p) => ({
      "@type": "ImageObject",
      contentUrl: `https://milimaniacademy.sc.ke/milimani-photos/${p.file}`,
      thumbnailUrl: `https://milimaniacademy.sc.ke/milimani-photos/${p.file}`,
      url: `https://milimaniacademy.sc.ke/gallery/`,
      name: p.name,
      caption: p.caption,
      description: p.description,
      contentLocation: "Kitengela, Kajiado County, Kenya",
      acquireLicensePage: "https://milimaniacademy.sc.ke/contact/",
      creator: {
        "@type": "Organization",
        name: "Milimani Kitengela Junior Academy",
        url: "https://milimaniacademy.sc.ke",
      },
      copyrightHolder: {
        "@type": "Organization",
        name: "Milimani Kitengela Junior Academy",
      },
    })),
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Milimani Kitengela Junior Academy",
    url: "https://milimaniacademy.sc.ke/",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://milimaniacademy.sc.ke/?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://milimaniacademy.sc.ke/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Campus Gallery",
        item: "https://milimaniacademy.sc.ke/gallery/",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Facilities",
        item: "https://milimaniacademy.sc.ke/facilities/",
      },
      {
        "@type": "ListItem",
        position: 4,
        name: "Admissions",
        item: "https://milimaniacademy.sc.ke/admissions/",
      },
      {
        "@type": "ListItem",
        position: 5,
        name: "Contact",
        item: "https://milimaniacademy.sc.ke/contact/",
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What classes and curriculum does Milimani Kitengela Junior Academy offer?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Milimani Kitengela Junior Academy provides qualitative Competency-Based Curriculum (CBC) education from Reception Class (children aged 3 years+), Kindergarten (PP1 & PP2), Primary School (Grade 1 to 6), through to Junior Secondary School (Grade 7 to 9 JSS).",
        },
      },
      {
        "@type": "Question",
        name: "Where is Milimani Kitengela Junior Academy located?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The academy is located next to the Milimani area, off Namanga Road, in Kitengela, Kajiado County, Kenya.",
        },
      },
      {
        "@type": "Question",
        name: "Does Milimani Academy offer safe school transport across Kitengela?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, the school operates a well-maintained fleet of safe, monitored yellow school buses and vans serving Kitengela town, Milimani, Acacia, Yukos, EPZ, and neighboring residential estates.",
        },
      },
      {
        "@type": "Question",
        name: "Is school uniform compulsory for 3-year-olds in Reception Class?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No school uniform is required for 3-year-olds joining our play-based Reception Class, allowing little learners a comfortable, gentle introduction to early education.",
        },
      },
      {
        "@type": "Question",
        name: "What facilities are available for Junior Secondary School (JSS)?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Our JSS students benefit from fully equipped science laboratories (Physics, Chemistry, Biology), an advanced digital ICT & coding hub, a stocked library, full-size sports grounds, and spacious new phase multi-storey tuition blocks.",
        },
      },
      {
        "@type": "Question",
        name: "How do parents apply for admissions at Milimani Kitengela Junior Academy?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Admissions are open for the 2027 academic year. Parents can apply online at https://milimaniacademy.sc.ke/admissions/, call +254 112 792 933, or visit the school for guided tours Monday to Friday (8:00 AM - 4:00 PM) and Saturdays (8:00 AM - 12:30 PM).",
        },
      },
    ],
  };

  const siteNavigationSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SiteNavigationElement",
        name: "Admissions 2027",
        url: "https://milimaniacademy.sc.ke/admissions/",
      },
      {
        "@type": "SiteNavigationElement",
        name: "Campus Photo Gallery",
        url: "https://milimaniacademy.sc.ke/gallery/",
      },
      {
        "@type": "SiteNavigationElement",
        name: "Kindergarten & Reception",
        url: "https://milimaniacademy.sc.ke/academics/kindergarten/",
      },
      {
        "@type": "SiteNavigationElement",
        name: "Junior Secondary (JSS)",
        url: "https://milimaniacademy.sc.ke/academics/junior-secondary/",
      },
      {
        "@type": "SiteNavigationElement",
        name: "School Facilities",
        url: "https://milimaniacademy.sc.ke/facilities/",
      },
      {
        "@type": "SiteNavigationElement",
        name: "Contact Us",
        url: "https://milimaniacademy.sc.ke/contact/",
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(siteNavigationSchema) }}
      />
    </>
  );
}
