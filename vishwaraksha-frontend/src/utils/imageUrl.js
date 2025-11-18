export const getImageUrl = (path) => {
  if (!path) return "/placeholder.png";

  // If backend already returns full URL, skip
  if (path.startsWith("http")) return path;

  // Your backend runs at port 8082
  return `http://localhost:8082${path}`;
};
