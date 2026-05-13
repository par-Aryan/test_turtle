function formatString(url) {
    // Remove the last ID
    const cleanedUrl = url.substring(0, url.lastIndexOf("-"));

    // Split the string by hyphen and capitalize each word
    const words = cleanedUrl.split("-").map(word => word.charAt(0).toUpperCase() + word.slice(1));
    return words.join(" ");
}

export default formatString;