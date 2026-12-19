export function Image({
  src,
  alt = "",
  className = "",
  loading = "lazy",
  onLoad,
  onError,
}) {
  /* Asset: caller-supplied src | Usage: Shared <img> wrapper for static/drop-in assets */
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading={loading}
      onLoad={onLoad}
      onError={onError}
      className={className}
    />
  );
}
