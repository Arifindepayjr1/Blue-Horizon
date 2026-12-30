import { useState } from "react";

// Profile picture that falls back to the user's initial when there is no image
// or the image cannot be loaded.
function Avatar({ src, name, className = "w-8 h-8" }) {
  const [failedSrc, setFailedSrc] = useState(null);

  if (!src || src === failedSrc) {
    return (
      <span
        aria-hidden="true"
        className={`${className} rounded-full shrink-0 inline-flex items-center justify-center bg-gray-200 text-gray-700 font-semibold border border-gray-300`}
      >
        {(name || "?").charAt(0).toUpperCase()}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={name ? `${name}'s profile` : "User profile"}
      onError={() => setFailedSrc(src)}
      className={`${className} rounded-full shrink-0 object-cover border border-gray-300`}
    />
  );
}

export default Avatar;
