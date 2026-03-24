export async function getTestimonials(termId) {

  const res = await fetch(
    `https://development.ikf.in/ikf/wp-json/wp/v2/cb_testimonialpost?testimonial_category=${termId}&_embed`,
    { cache: "no-store" }
  );

  return res.json();
}