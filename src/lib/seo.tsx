export function PersonJSONLD() {
    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "Person",
                    name: "Afsal Fouzan",
                    jobTitle: "Software Development Engineer | Frontend Developer",
                    url: "https://your-domain.com",
                    sameAs: [
                        "https://www.linkedin.com/in/yourprofile/",
                        "https://github.com/yourgithub",
                        "https://twitter.com/yourtwitter",
                    ],
                    worksFor: {
                        "@type": "Organization",
                        name: "Freelance",
                    },
                }),
            }}
        />
    );
}
