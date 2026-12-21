import { ServiceMetadataLayout } from "@/app/components/layout/ServiceMetadataLayout";

export async function generateMetadata() {
    const { generateServiceMetadata } = await import("@/app/components/layout/ServiceMetadataLayout");
    return generateServiceMetadata('swrahan-astrology-numerology-platform');
}

export default function Layout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <ServiceMetadataLayout serviceSlug="swrahan-astrology-numerology-platform">
            {children}
        </ServiceMetadataLayout>
    );
}
