export async function getServices() {
  const res = await fetch(
    "https://development.ikf.in/ikf/wp-json/wp/v2/cb_services?_fields=acf",
    {
      cache: "no-store"
    }
  );

  return res.json();
}