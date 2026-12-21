import { ServiceMetadataLayout } from "@/app/components/layout/ServiceMetadataLayout";

export async function generateMetadata() {
  const { generateServiceMetadata } = await import("@/app/components/layout/ServiceMetadataLayout");
  return generateServiceMetadata('enterprise-application-development');
}

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ServiceMetadataLayout serviceSlug="enterprise-application-development">
      {children}
    </ServiceMetadataLayout>
  );
}
