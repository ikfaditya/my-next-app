function extractServiceName(shortcode) {

  const match = shortcode.match(/servicename="([^"]+)"/);

  return match ? match[1] : null;

}