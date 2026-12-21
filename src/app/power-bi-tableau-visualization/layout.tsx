import { ServiceMetadataLayout } from "@/app/components/layout/ServiceMetadataLayout";

export async function generateMetadata() {
  const { generateServiceMetadata } = await import("@/app/components/layout/ServiceMetadataLayout");
  return generateServiceMetadata('power-bi-tableau-visualization');
}

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ServiceMetadataLayout serviceSlug="power-bi-tableau-visualization">
      {children}
    </ServiceMetadataLayout>
  );
}
