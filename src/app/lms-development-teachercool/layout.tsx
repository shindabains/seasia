import { ServiceMetadataLayout } from "@/app/components/layout/ServiceMetadataLayout";

export async function generateMetadata() {
    const { generateServiceMetadata } = await import("@/app/components/layout/ServiceMetadataLayout");
    return generateServiceMetadata('lms-development-teachercool');
}

export default function Layout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <ServiceMetadataLayout serviceSlug="lms-development-teachercool">
            {children}
        </ServiceMetadataLayout>
    );
}
