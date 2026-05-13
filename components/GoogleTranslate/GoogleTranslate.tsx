// components/GoogleTranslate.js
import { useEffect, useState } from "react";

declare global {
  interface Window {
    loadGoogleTranslate?: () => void;
    google?: any;
  }
}

function GoogleTranslate() {
  const [detectedLanguage, setDetectedLanguage] = useState("en"); // Default to English
  const [isLoading, setIsLoading] = useState(true);

  // Country code to language mapping
  const countryToLanguage: any = {
    AR: "ar", // Argentina -> Arabic (assuming you meant Arabic)
    // ES: "es", // Spain -> Spanish
    // FR: "fr", // France -> French
    // CN: "zh-CN", // China -> Chinese Simplified
    // TW: "zh-TW", // Taiwan -> Chinese Traditional
    // PT: "pt", // Portugal -> Portuguese
    // IN: "en", // India -> English (or you could use "hi" for Hindi)
    // US: "en", // United States -> English
    // GB: "en", // United Kingdom -> English
    // Add more country mappings as needed
  };

  // Fetch user's location and set language
  useEffect(() => {
    const fetchLocation = async () => {
      try {
        const response = await fetch("https://ipapi.co/json/");
        const data = await response.json();

        console.log("IP API Response:", data);

        const countryCode = data.country_code;
        const language = countryToLanguage[countryCode] || "en"; // Default to English if country not mapped

        console.log(`Country: ${countryCode}, Language: ${language}`);
        setDetectedLanguage(language);
      } catch (error) {
        console.error("Error fetching location:", error);
        // Keep default language (English) on error
      } finally {
        setIsLoading(false);
      }
    };

    fetchLocation();
  }, []);

  useEffect(() => {
    if (isLoading) return; // Don't load Google Translate until we have the language

    // Ensure the script is added when the component is mounted
    const script = document.createElement("script");
    script.src =
      "https://translate.google.com/translate_a/element.js?cb=loadGoogleTranslate";
    script.async = true;
    document.body.appendChild(script);

    // Cleanup the script when the component is unmounted
    return () => {
      try {
        if (script && document.body.contains(script)) {
          document.body.removeChild(script);
        } else if (script) {
          script.remove();
        }
      } catch (error) {
        console.debug("Google Translate script cleanup error:", error);
      }
    };
  }, [isLoading]);

  useEffect(() => {
    if (isLoading) return;

    // Load the Google Translate Element when the script is loaded
    window.loadGoogleTranslate = () => {
      new window.google.translate.TranslateElement(
        {
          pageLanguage: detectedLanguage, // Use detected language as page language
          includedLanguages: "es,fr,zh-CN,zh-TW,en,pt,ar,hi",
          layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
          autoDisplay: false,
        },
        "google_language_change",
      );
    };
  }, [detectedLanguage, isLoading]);

  if (isLoading) {
    return <div>Loading translator...</div>;
  }

  return (
    <>
      <div>
        {/* <div id="google_language_change" className="language"></div>
      <div style={{ fontSize: "12px", color: "#666", marginTop: "5px" }}>
        Detected language: {detectedLanguage}
      </div> */}
      </div>
    </>
  );
}

export default GoogleTranslate;
