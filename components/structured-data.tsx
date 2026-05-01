interface StructuredDataProps {
  data: unknown;
}

export function StructuredData({ data }: StructuredDataProps) {
  return (
    <script
      type="application/ld+json"
      // JSON-LD should be raw JSON, not HTML-escaped.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

