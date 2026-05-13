function convertToUrl(string) {
  const cleanInput = string.replace(/[^\w\s:-]+/g, "");

  // Replace spaces and colons with hyphens and convert to lowercase
  const words = cleanInput.replace(/\s+|:/g, "-").toLowerCase().split("-");

  // Limit to the desired number of words and join them with hyphens
  return words.slice(0, 9).join("-");
}

export default convertToUrl;
