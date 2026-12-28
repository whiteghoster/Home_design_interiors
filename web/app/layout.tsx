import { Analytics } from "@vercel/analytics/next";
import { Manrope } from "next/font/google";
import type { Metadata, Viewport } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SITE } from "@/lib/site-config";
import { getWebsiteContent, payloadMediaUrl } from "@/lib/payload";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const site = await getWebsiteContent();
  const siteUrl = site.siteUrl || SITE.siteUrl;
  const title = site.homeSEO?.title || site.name || SITE.name;
  const description =
    site.homeSEO?.description || site.description || SITE.siteDescription;
  const image = payloadMediaUrl(site.homeSEO?.image || site.defaultSocialImage);
  const brandIcon = payloadMediaUrl(site.brandIcon);

  return {
    ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
    title: { default: title, template: "%s | " + (site.name || SITE.name) },
    description,
    generator: "Next.js",
    openGraph: {
      type: "website",
      locale: (site.locale || SITE.market.locale).replace("-", "_"),
      siteName: site.name || SITE.name,
      title,
      description,
      ...(siteUrl && image
        ? { images: [{ url: image, alt: site.name || SITE.name }] }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(siteUrl && image ? { images: [image] } : {}),
    },
    icons: brandIcon ? { icon: [{ url: brandIcon }] } : undefined,
  };
}

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#f7f4ee",
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const site = await getWebsiteContent();
  const name = site.name || SITE.name;
  const siteUrl = site.siteUrl || SITE.siteUrl;
  const locale = site.locale || SITE.market.locale;
  const brandIcon = payloadMediaUrl(site.brandIcon);
  const organizationId = siteUrl
    ? `${siteUrl.replace(/\/$/, "")}/#organization`
    : undefined;
  const websiteStructuredData =
    siteUrl && organizationId
      ? {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": organizationId,
              name,
              url: siteUrl,
              ...(brandIcon ? { logo: brandIcon } : {}),
              contactPoint: {
                "@type": "ContactPoint",
                telephone: site.phone || SITE.phone.display,
                contactType: "customer service",
              },
            },
            {
              "@type": "WebSite",
              "@id": `${siteUrl.replace(/\/$/, "")}/#website`,
              name,
              url: siteUrl,
              publisher: { "@id": organizationId },
              inLanguage: locale,
            },
          ],
        }
      : null;

  return (
    <html lang={locale} className={"bg-background " + manrope.variable}>
      <body className="font-sans antialiased">
        {websiteStructuredData && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(websiteStructuredData).replace(
                /</g,
                "\\u003c",
              ),
            }}
          />
        )}
        <SiteHeader
          name={name}
          links={site.headerLinks || []}
          ctaLabel={site.headerCtaLabel}
          ctaHref={site.headerCtaHref}
        />
        {children}
        <SiteFooter
          name={name}
          tagline={site.footerTagline || site.tagline}
          socialLinks={site.socialLinks || []}
          columns={site.footerColumns || []}
          bottomLine={site.footerBottomLine}
        />
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
