export async function getServices() {
  const res = await fetch(
    "https://yourdomain.com/wp-json/wp/v2/cb_services",
    {
      cache: "no-store",
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch services");
  }

  return res.json();
}