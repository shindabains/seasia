import { ServiceMetadataLayout } from "@/app/components/layout/ServiceMetadataLayout";

export async function generateMetadata() {
  const { generateServiceMetadata } = await import("@/app/components/layout/ServiceMetadataLayout");
  return generateServiceMetadata('news');
}

export default function NewsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ServiceMetadataLayout serviceSlug="news">
      {children}
    </ServiceMetadataLayout>
  );
}
