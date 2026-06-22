import Image from "next/image";
import { cn } from "@/lib/utils";
import { SITE } from "@/lib/content";

interface SocecolLogoProps {
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
}

export function SocecolLogo({
  className,
  width = 200,
  height = 86,
  priority = false,
}: SocecolLogoProps) {
  return (
    <Image
      src={SITE.logoPath}
      alt="Logo Sociedad de Ecología de Chile (SOCECOL)"
      width={width}
      height={height}
      className={cn("h-auto w-auto object-contain", className)}
      priority={priority}
    />
  );
}
