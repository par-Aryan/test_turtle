function convertFromUrl(slug) {
  if (!slug) return "";

  // Split the slug by hyphens
  const words = slug.split("-");

  // Capitalize the first letter of each word
  const capitalizedWords = words.map((word) => {
    if (word.length === 0) return "";
    return word.charAt(0).toUpperCase() + word.slice(1);
  });

  // Join the words with spaces
  return capitalizedWords.join(" ");
}

export default convertFromUrl;
