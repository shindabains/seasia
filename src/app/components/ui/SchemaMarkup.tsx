interface SchemaMarkupProps {
  schema: string;
}

export function SchemaMarkup({ schema }: SchemaMarkupProps) {
  if (!schema) {
    return null;
  }

  const trimmed = schema.trim();
  const scriptMatch = trimmed.match(
    /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/i
  );
  const payload = (scriptMatch?.[1] || trimmed).trim();

  try {
    JSON.parse(payload);
  } catch (error) {
    console.error('Invalid schema markup JSON:', error);
    return null;
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: payload }}
    />
  );
}
