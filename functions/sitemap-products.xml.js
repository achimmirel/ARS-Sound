export async function onRequestGet() {
  const response = await fetch(
    "https://ars-product-importer.achimmirelalex.workers.dev/sitemap-products.xml"
  );

  if (!response.ok) {
    return new Response("Sitemap indisponibil", {
      status: 502
    });
  }

  return new Response(await response.text(), {
    headers: {
      "Content-Type": "application/xml; charset=UTF-8",
      "Cache-Control": "public, max-age=3600"
    }
  });
}
