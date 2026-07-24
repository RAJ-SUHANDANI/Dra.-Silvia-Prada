export function generateMeta(title, description, image) {
  return {
    title,
    description,
    image: image || "/og-image.jpg",
    url: "https://silviaprada.com",
  };
}