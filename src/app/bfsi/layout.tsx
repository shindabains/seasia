import { ServiceMetadataLayout } from "@/app/components/layout/ServiceMetadataLayout";

export async function generateMetadata() {
  const { generateServiceMetadata } = await import("@/app/components/layout/ServiceMetadataLayout");
  const metadata = await generateServiceMetadata('bfsi-software-development');
  const canonical = "https://www.seasiainfotech.com/bfsi";
  return {
    ...metadata,
    alternates: { ...metadata.alternates, canonical },
    openGraph: metadata.openGraph
      ? { ...metadata.openGraph, url: canonical }
      : metadata.openGraph,
  };
}

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ServiceMetadataLayout serviceSlug="bfsi-software-development">
      {children}
    </ServiceMetadataLayout>
  );
}
