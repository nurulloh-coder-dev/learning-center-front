/** Tuzilgan ma'lumot (schema.org). `<` belgisi qochiriladi — matn ichidagi `</script>` sahifani buzmasin. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type='application/ld+json'
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}
