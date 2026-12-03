import { useEffect, useState } from "react";
import { resolveImageUrl } from "../../api";

function ImageWithFallback({
  src,
  alt = "",
  className = "",
  imageClassName = "",
  fallback,
  loading = "lazy",
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => setFailed(false), [src]);

  const imageUrl = resolveImageUrl(src);

  return (
    <div className={className}>
      {imageUrl && !failed ? (
        <img
          src={imageUrl}
          alt={alt}
          loading={loading}
          className={imageClassName}
          onError={() => setFailed(true)}
        />
      ) : fallback}
    </div>
  );
}

export default ImageWithFallback;
