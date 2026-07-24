export function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export function formatNumber(num) {
  if (num >= 1000) {
    return (num / 1000).toFixed(1).replace(/\.0$/, "") + "k";
  }
  return num.toString();
}

export function getImageUrl(path) {
  if (!path || path === "/images/gallery-1.jpg") {
    return "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&q=80";
  }
  if (path === "/images/gallery-2.jpg") {
    return "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80";
  }
  if (path === "/images/gallery-3.jpg") {
    return "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&q=80";
  }
  if (path === "/images/gallery-4.jpg") {
    return "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=800&q=80";
  }
  if (path === "/images/gallery-5.jpg") {
    return "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&q=80";
  }
  if (path === "/images/gallery-6.jpg") {
    return "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&q=80";
  }
  if (path === "/images/gallery-7.jpg") {
    return "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&q=80";
  }
  if (path === "/images/gallery-8.jpg") {
    return "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80";
  }
  if (path === "/images/gallery-9.jpg") {
    return "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&q=80";
  }
  if (path === "/images/gallery-10.jpg") {
    return "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=800&q=80";
  }
  if (path === "/images/gallery-11.jpg") {
    return "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&q=80";
  }
  if (path === "/images/gallery-12.jpg") {
    return "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&q=80";
  }
  if (path?.includes("insta")) {
    return "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&q=80";
  }
  if (path?.includes("dra-silvia")) {
    return "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=1200&q=80";
  }
  return "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&q=80";
}