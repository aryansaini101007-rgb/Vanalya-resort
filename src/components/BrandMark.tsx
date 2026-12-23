import Image from "next/image";
import Link from "next/link";

interface BrandMarkProps {
  tone?: "light" | "dark";
  className?: string;
}

export function BrandMark({ tone = "dark", className = "" }: BrandMarkProps) {
  const src =
    tone === "light"
      ? "/assets/brand/vanalya-logo-light.png"
      : "/assets/brand/vanalya-logo-dark.png";

  return (
    <Link
      href="/"
      className={`group inline-flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-4 ${className}`}
      aria-label="Vanalya Farm Stay — Return to homepage"
    >
      <Image
        src={src}
        alt="Vanalya Farm Stay"
        width={171}
        height={159}
        priority
        className="h-14 sm:h-16 lg:h-[72px] w-auto object-contain transition-transform duration-500 group-hover:scale-105 drop-shadow-sm"
      />
    </Link>
  );
}
