import { ServiceMetadataLayout } from "@/app/components/layout/ServiceMetadataLayout";

export async function generateMetadata() {
  const { generateServiceMetadata } = await import("@/app/components/layout/ServiceMetadataLayout");
  return generateServiceMetadata('realesta-ai-real-estate-investment-platform');
}

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ServiceMetadataLayout serviceSlug="realesta-ai-real-estate-investment-platform">
      {children}
    </ServiceMetadataLayout>
  );
}
