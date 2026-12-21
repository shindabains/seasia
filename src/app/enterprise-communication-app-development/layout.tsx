import { ServiceMetadataLayout } from "@/app/components/layout/ServiceMetadataLayout";

export async function generateMetadata() {
    const { generateServiceMetadata } = await import("@/app/components/layout/ServiceMetadataLayout");
    return generateServiceMetadata('enterprise-communication-app-development');
}

export default function Layout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <ServiceMetadataLayout serviceSlug="enterprise-communication-app-development">
            {children}
        </ServiceMetadataLayout>
    );
}
