import { Facebook } from "lucide-react";
import { socialLinks } from "@/lib/content";
import { cn } from "@/lib/utils";

function XIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn("h-4 w-4 fill-current", className)}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const SOCIAL_ITEMS = [
  {
    name: "Facebook",
    href: socialLinks.facebook,
    Icon: Facebook,
    label: "SOCECOL en Facebook",
  },
  {
    name: "X",
    href: socialLinks.x,
    Icon: XIcon,
    label: "SOCECOL en X (Twitter)",
  },
] as const;

type SocialLinksProps = {
  variant?: "header" | "footer";
  className?: string;
};

export function SocialLinks({ variant = "header", className }: SocialLinksProps) {
  const isFooter = variant === "footer";

  return (
    <div
      className={cn("flex items-center gap-2", className)}
      role="list"
      aria-label="Redes sociales de SOCECOL"
    >
      {SOCIAL_ITEMS.map(({ name, href, Icon, label }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          role="listitem"
          className={cn(
            "inline-flex h-9 w-9 items-center justify-center rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-socecol-sage focus-visible:ring-offset-2",
            isFooter
              ? "bg-white/10 text-slate-100 hover:bg-white/20 hover:text-white"
              : "border border-socecol-sage/25 bg-white text-socecol-forest hover:border-socecol-sage hover:bg-socecol-sand",
          )}
        >
          <Icon className={isFooter ? undefined : "h-4 w-4"} />
        </a>
      ))}
    </div>
  );
}
