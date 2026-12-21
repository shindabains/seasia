import { ServiceMetadataLayout } from "@/app/components/layout/ServiceMetadataLayout";

export async function generateMetadata() {
    const { generateServiceMetadata } = await import("@/app/components/layout/ServiceMetadataLayout");
    return generateServiceMetadata('ai-powered-journaling-platform-development');
}

export default function Layout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <ServiceMetadataLayout serviceSlug="ai-powered-journaling-platform-development">
            {children}
        </ServiceMetadataLayout>
    );
}
