import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { NicheLandingPage } from "@/components/NicheLandingPage";
import { SITE } from "@/content/site";

const PAGE = SITE.extraPages.find((p) => p.slug === "assinar-iptv")!;

export const Route = createFileRoute("/assinar-iptv")({
  head: () => ({
    ...pageMeta({
      title: PAGE.seoTitle,
      description: PAGE.description,
      path: "/assinar-iptv",
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: PAGE.label, item: `${SITE_URL}/assinar-iptv` },
          ],
        }),
      },
      ...(PAGE.faq.length > 0
        ? [{
            type: "application/ld+json",
            children: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: PAGE.faq.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            }),
          }]
        : []),
    ],
  }),
  component: ExtraPageComponent,
});

function ExtraPageComponent() {
  return <NicheLandingPage page={PAGE} />;
}
