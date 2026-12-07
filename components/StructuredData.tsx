export default function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Pravallika Annapareddy",
    url: "https://pravallika-portfolio-one.vercel.app",
    image: "https://pravallika-portfolio-one.vercel.app/og-image.png",
    jobTitle: "Full-Stack Software Developer",
    description:
      "Full-Stack Software Developer with 3+ years of experience building scalable SaaS and FinTech applications.",
    email: "pravalika.ed@gmail.com",
    telephone: "+16673546625",
    address: {
      "@type": "PostalAddress",
      addressCountry: "USA",
    },
    sameAs: [
      "https://www.linkedin.com/in/pravallika797",
      "https://github.com/vallika410",
    ],
    alumniOf: [
      {
        "@type": "EducationalOrganization",
        name: "University of Maryland, Baltimore County",
      },
      {
        "@type": "EducationalOrganization",
        name: "National Institute of Technology, Rourkela",
      },
    ],
    knowsAbout: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Python",
      "Go",
      "AWS",
      "Docker",
      "Kubernetes",
      "Full-Stack Development",
      "SaaS Development",
      "FinTech",
      "Microservices",
    ],
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        name: "Scrum Master Certification",
        credentialCategory: "certification",
        recognizedBy: {
          "@type": "Organization",
          name: "Scrum Alliance, Inc.",
        },
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "Project Management Professional (PMP)",
        credentialCategory: "certification",
        recognizedBy: {
          "@type": "Organization",
          name: "PMI",
        },
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "AWS Certified Developer – Associate",
        credentialCategory: "certification",
        recognizedBy: {
          "@type": "Organization",
          name: "Amazon Web Services",
        },
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "AWS Certified Cloud Practitioner",
        credentialCategory: "certification",
        recognizedBy: {
          "@type": "Organization",
          name: "Amazon Web Services",
        },
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}
