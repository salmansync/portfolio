import Link from "next/link";

export function Button({
  children,
  href,
  external = false,
  variant = "primary",
  className = "",
}) {
  const styles =
    variant === "primary"
      ? "bg-white text-black hover:bg-zinc-200"
      : "border border-white/20 bg-white/[0.04] text-white hover:border-white/50 hover:bg-white/[0.1]";

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-[color,background-color,border-color,opacity,transform] duration-150 ${styles} ${className}`}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      prefetch
      className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-[color,background-color,border-color,opacity,transform] duration-150 ${styles} ${className}`}
    >
      {children}
    </Link>
  );
}