import { decode } from "blurhash";
import { useEffect, useState } from "react";

const BlurhashVideo = ({
  src,
  alt,
  className,
  blurhash,
  width = 400,
  height = 300,
}: {
  src: string;
  alt: string;
  className?: string;
  blurhash?: string;
  width?: number;
  height?: number;
}) => {
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [blurDataURL, setBlurDataURL] = useState<string>("");

  useEffect(() => {
    if (blurhash) {
      try {
        // Decode blurhash to canvas
        const canvas = document.createElement("canvas");
        canvas.width = 32;
        canvas.height = 32;
        const ctx = canvas.getContext("2d");

        if (ctx) {
          const pixels = decode(blurhash, 32, 32);
          const imageData = ctx.createImageData(32, 32);
          imageData.data.set(pixels);
          ctx.putImageData(imageData, 0, 0);
          setBlurDataURL(canvas.toDataURL());
        }
      } catch (error) {
        console.error("Error decoding blurhash:", error);
      }
    }
  }, [blurhash]);

  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      {/* Blurhash placeholder */}
      {blurDataURL && !videoLoaded && (
        <img
          src={blurDataURL}
          alt={alt}
          className={className}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "blur(10px)",
            transform: "scale(1.1)", // Slightly scale to hide blur edges
          }}
        />
      )}

      {/* Actual video */}
      <video
        src={src}
        className={className}
        onCanPlayThrough={() => setVideoLoaded(true)}
        width={width}
        height={height}
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: videoLoaded ? 1 : 0,
          transition: "opacity 0.3s ease-in-out",
        }}
        loop
        muted
        playsInline
        autoPlay
      />
    </div>
  );
};

export default BlurhashVideo;
