import { cn } from "@/lib/utils";

type Variant =
  | "horizontal-black"
  | "horizontal-white"
  | "icon-primary";

type Props = {
  variant?: Variant;
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg";
};

const SRC: Record<Variant, string> = {
  "horizontal-black": "/branding/logo-horizontal-black.svg",
  "horizontal-white": "/branding/logo-horizontal-white.svg",
  "icon-primary": "/branding/icon-primary.svg",
};

export function FlexzaLogo({
  variant = "horizontal-black",
  className,
  showText = true,
  size = "md",
}: Props) {
  if (variant === "icon-primary") {
    const iconSize =
      size === "sm" ? "h-8 w-8" : size === "lg" ? "h-12 w-12" : "h-10 w-10";
    return (
      <img
        src={SRC[variant]}
        alt="Flexza"
        className={cn(iconSize, "object-contain", className)}
      />
    );
  }

  if (!showText) {
    return (
      <img
        src="/branding/icon-primary.svg"
        alt="Flexza"
        className={cn("h-10 w-10 object-contain", className)}
      />
    );
  }

  const height =
    size === "sm" ? "h-8" : size === "lg" ? "h-12" : "h-10";

  return (
    <img
      src={SRC[variant]}
      alt="Flexza"
      className={cn(height, "w-auto object-contain", className)}
    />
  );
}

/** @deprecated Use FlexzaLogo */
export const QuebaLogo = FlexzaLogo;
