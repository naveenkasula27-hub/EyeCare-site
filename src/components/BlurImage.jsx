import { useState } from "react";
import { blurPlaceholder } from "../assets/images";

/**
 * Lazy image with a tiny inline blur-up placeholder (no extra network
 * request) that fades into the real image once it loads.
 */
export default function BlurImage({
  filename,
  src,
  alt,
  className = "",
  imgClassName = "",
  loading = "lazy",
}) {
  const [loaded, setLoaded] = useState(false);
  const placeholder = blurPlaceholder(filename);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {placeholder && (
        <img
          src={placeholder}
          alt=""
          aria-hidden="true"
          className={`absolute inset-0 w-full h-full object-cover scale-105 blur-md transition-opacity duration-500 ${
            loaded ? "opacity-0" : "opacity-100"
          }`}
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={loading}
        onLoad={() => setLoaded(true)}
        className={`relative w-full h-full object-cover transition-opacity duration-500 ${
          loaded ? "opacity-100" : "opacity-0"
        } ${imgClassName}`}
      />
    </div>
  );
}
