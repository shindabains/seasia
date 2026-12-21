"use client"
import React, { useState, useEffect, use, useCallback } from 'react';
import { ArrowLeft, Loader2, RefreshCw } from 'lucide-react';
import Link from 'next/link';
import { Box, Button, Text, Flex, Badge } from '@radix-ui/themes';
import * as Separator from '@radix-ui/react-separator';

interface ServiceMeta {
  _id: string;
  serviceName: string;
  slug: string;
  metaTitle: string;
  metaDescription: string;
  canonicalUrl: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
  schemaMarkup?: string;
  status: 'Draft' | 'Published';
  createdAt: string;
  updatedAt: string;
}

export default function ViewServiceMeta({ params }: { params: Promise<{ id: string }> }) {
  const [serviceMeta, setServiceMeta] = useState<ServiceMeta | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Unwrap params with React.use()
  const resolvedParams = use(params);
  const serviceId = resolvedParams.id;

  const fetchServiceMeta = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/admin/service-meta/${serviceId}`);
      if (!response.ok) {
        throw new Error('Failed to fetch service meta');
      }
      const data = await response.json();
      setServiceMeta(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch service meta');
    } finally {
      setLoading(false);
    }
  }, [serviceId]);

  useEffect(() => {
    fetchServiceMeta();
  }, [serviceId, fetchServiceMeta]);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-center min-h-64">
          <div className="text-center">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
            <Text size="3" weight="medium" className="text-gray-900">
              Loading Service Meta...
            </Text>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-center min-h-64">
          <div className="text-center">
            <Text size="3" weight="medium" className="text-red-600 mb-4">
              Error: {error}
            </Text>
            <Button onClick={fetchServiceMeta}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Try Again
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (!serviceMeta) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-center min-h-64">
          <div className="text-center">
            <Text size="3" weight="medium" className="text-gray-600">
              Service Meta not found
            </Text>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Flex justify="between" align="center">
        <div>
          <Flex gap="3" align="center" mb="2">
            <Link href="/admin/service-meta">
              <Button variant="ghost" size="1">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Service Meta
              </Button>
            </Link>
          </Flex>
          <Text size="6" weight="bold" className="text-gray-900">
            {serviceMeta.serviceName}
          </Text>
          <Text size="3" className="text-gray-500">
            Service Meta Details
          </Text>
        </div>
        <Badge variant="soft" color={serviceMeta.status === 'Published' ? 'green' : 'yellow'}>
          {serviceMeta.status}
        </Badge>
      </Flex>

      <Separator.Root className="h-px bg-gray-200" />

      {/* Service Information */}
      <Box className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <Text size="4" weight="bold" className="text-gray-900 mb-4">
          Service Information
        </Text>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Text size="2" weight="medium" className="text-gray-700 mb-1">
              Service Name
            </Text>
            <Text size="3" className="text-gray-900">
              {serviceMeta.serviceName}
            </Text>
          </div>
          <div>
            <Text size="2" weight="medium" className="text-gray-700 mb-1">
              Slug
            </Text>
            <Text size="3" className="text-gray-900">
              /{serviceMeta.slug}
            </Text>
          </div>
          <div>
            <Text size="2" weight="medium" className="text-gray-700 mb-1">
              Canonical URL
            </Text>
            <a
              href={serviceMeta.canonicalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800 underline"
            >
              {serviceMeta.canonicalUrl}
            </a>
          </div>
        </div>
      </Box>

      {/* Meta Information */}
      <Box className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <Text size="4" weight="bold" className="text-gray-900 mb-4">
          Meta Information
        </Text>
        <div className="space-y-6">
          <div>
            <Text size="2" weight="medium" className="text-gray-700 mb-1">
              Meta Title
            </Text>
            <Text size="3" className="text-gray-900">
              {serviceMeta.metaTitle}
            </Text>
          </div>
          <div>
            <Text size="2" weight="medium" className="text-gray-700 mb-1">
              Meta Description
            </Text>
            <Text size="3" className="text-gray-600">
              {serviceMeta.metaDescription}
            </Text>
          </div>
        </div>
      </Box>

      {/* Social Media Tags */}
      {(serviceMeta.ogTitle || serviceMeta.twitterTitle) && (
        <Box className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <Text size="4" weight="bold" className="text-gray-900 mb-4">
            Social Media Tags
          </Text>
          <div className="space-y-4">
            {serviceMeta.ogTitle && (
              <div>
                <Text size="2" weight="medium" className="text-gray-700 mb-2">
                  Open Graph Title
                </Text>
                <Text size="3" className="text-gray-900">
                  {serviceMeta.ogTitle}
                </Text>
              </div>
            )}
            {serviceMeta.ogDescription && (
              <div>
                <Text size="2" weight="medium" className="text-gray-700 mb-2">
                  Open Graph Description
                </Text>
                <Text size="3" className="text-gray-600">
                  {serviceMeta.ogDescription}
                </Text>
              </div>
            )}
            {serviceMeta.twitterTitle && (
              <div>
                <Text size="2" weight="medium" className="text-gray-700 mb-2">
                  Twitter Title
                </Text>
                <Text size="3" className="text-gray-900">
                  {serviceMeta.twitterTitle}
                </Text>
              </div>
            )}
            {serviceMeta.twitterDescription && (
              <div>
                <Text size="2" weight="medium" className="text-gray-700 mb-2">
                  Twitter Description
                </Text>
                <Text size="3" className="text-gray-600">
                  {serviceMeta.twitterDescription}
                </Text>
              </div>
            )}
          </div>
        </Box>
      )}

      {/* Schema Markup */}
      {serviceMeta.schemaMarkup && (
        <Box className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <Text size="4" weight="bold" className="text-gray-900 mb-4">
            Schema Markup (JSON-LD)
          </Text>
          <div>
            <Text size="2" weight="medium" className="text-gray-700 mb-2">
              Structured Data
            </Text>
            <pre className="bg-gray-50 p-4 rounded-md text-xs font-mono text-gray-800 overflow-x-auto border border-gray-200">
              {serviceMeta.schemaMarkup}
            </pre>
          </div>
        </Box>
      )}

      {/* Timestamps */}
      <Box className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <Text size="4" weight="bold" className="text-gray-900 mb-4">
          Timestamps
        </Text>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Text size="2" weight="medium" className="text-gray-700 mb-1">
              Created
            </Text>
            <Text size="3" className="text-gray-900">
              {new Date(serviceMeta.createdAt).toLocaleString()}
            </Text>
          </div>
          <div>
            <Text size="2" weight="medium" className="text-gray-700 mb-1">
              Last Updated
            </Text>
            <Text size="3" className="text-gray-900">
              {new Date(serviceMeta.updatedAt).toLocaleString()}
            </Text>
          </div>
        </div>
      </Box>

      {/* Actions */}
      <Flex gap="3" justify="end">
        <Button variant="outline" asChild>
          <Link href={`/admin/service-meta/${serviceMeta._id}/edit`}>
            Edit Service Meta
          </Link>
        </Button>
        <Button asChild>
          <Link href="/admin/service-meta">
            Back to List
          </Link>
        </Button>
      </Flex>
    </div>
  );
}


