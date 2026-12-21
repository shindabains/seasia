import { ServiceMetadataLayout } from "@/app/components/layout/ServiceMetadataLayout";

export async function generateMetadata() {
  const { generateServiceMetadata } = await import("@/app/components/layout/ServiceMetadataLayout");
  return generateServiceMetadata('wellness-booking-app');
}

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ServiceMetadataLayout serviceSlug="wellness-booking-app">
      {children}
    </ServiceMetadataLayout>
  );
}
