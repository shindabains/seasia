import {SchemaMarkup} from '../ui/SchemaMarkup';
import ComingSoonClient from '@/app/coming-soon/ComingSoonClient';
import type { Metadata } from 'next';
import { buildServiceMetadataBySlug } from '@/lib/server-utils';

interface ServiceMetadataLayoutProps {
  children: React.ReactNode;
  serviceSlug: string;
}

export async function generateServiceMetadata(serviceSlug: string): Promise<Metadata> {
  const result = await buildServiceMetadataBySlug(serviceSlug);
  return result.metadata;
}

export async function ServiceMetadataLayout({
  children,
  serviceSlug,
}: ServiceMetadataLayoutProps) {
  // Fetch service metadata based on the provided slug
  const result = await buildServiceMetadataBySlug(serviceSlug);

  const isVisible = result.isVisible !== false;

  return (
    <>
      {result.schemaMarkup && (
        <SchemaMarkup schema={result.schemaMarkup} />
      )}
      {isVisible ? children : <ComingSoonClient />}
    </>
  );
}
