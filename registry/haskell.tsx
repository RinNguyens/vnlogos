// Haskell logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE4MSI+PHBhdGggZmlsbD0iIzQ1M2E2MiIgZD0ibTAgMTgwLjU5MSA2MC4yMzUtOTAuMjk0TDAgMGg0NS4xNzZsNjAuMjM2IDkwLjI5Ny02MC4yMzYgOTAuMjk0eiIvPjxwYXRoIGZpbGw9IiM1ZTUwODYiIGQ9Im02MC4yMzUgMTgwLjU5MSA2MC4yMzYtOTAuMjk0TDYwLjIzNSAwaDQ1LjE3N2wxMjAuNDY1IDE4MC41OTFoLTQ1LjE3MUwxNDMuMDYgMTI0LjE2bC0zNy42NSA1Ni40M3oiLz48cGF0aCBmaWxsPSIjOGY0ZThiIiBkPSJtMjA1LjgwNCAxMjcuOTItMjAuMDc5LTMwLjFIMjU2djMwLjEwMmgtNTAuMTk2em0tMzAuMTE4LTQ1LjE0NS0yMC4wNzgtMzAuMUgyNTZ2MzAuMXoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE4MSI+PHBhdGggZmlsbD0iIzY3NTY5MiIgZD0ibTAgMTgwLjU5MSA2MC4yMzUtOTAuMjk0TDAgMGg0NS4xNzZsNjAuMjM2IDkwLjI5Ny02MC4yMzYgOTAuMjk0eiIvPjxwYXRoIGZpbGw9IiM2NTU2OTAiIGQ9Im02MC4yMzUgMTgwLjU5MSA2MC4yMzYtOTAuMjk0TDYwLjIzNSAwaDQ1LjE3N2wxMjAuNDY1IDE4MC41OTFoLTQ1LjE3MUwxNDMuMDYgMTI0LjE2bC0zNy42NSA1Ni40M3oiLz48cGF0aCBmaWxsPSIjOGY0ZThiIiBkPSJtMjA1LjgwNCAxMjcuOTItMjAuMDc5LTMwLjFIMjU2djMwLjEwMmgtNTAuMTk2em0tMzAuMTE4LTQ1LjE0NS0yMC4wNzgtMzAuMUgyNTZ2MzAuMXoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCAzLjUzNSA1LjY0NyAxMiAwIDIwLjQ2NWg0LjIzNUw5Ljg4MyAxMiA0LjIzNSAzLjUzNXptNS42NDcgMEwxMS4yOTQgMTJsLTUuNjQ3IDguNDY1aDQuMjM1bDMuNTMtNS4yOSAzLjUzIDUuMjloNC4yMzRMOS44ODMgMy41MzV6bTguOTQxIDQuOTM4IDEuODgzIDIuODIySDI0VjguNDczem0yLjgyNCA0LjIzMiAxLjg4MiAyLjgyMkgyNHYtMi44MjJ6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type HaskellLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Haskell, brand colour #5D4F85. */
export function HaskellLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Haskell", style, ...props }: HaskellLogoProps) {
  if (variant === "mono") {
    return (
      <span
        role="img"
        aria-label={alt}
        style={{ display: "inline-block", width: size, height: size, flex: "none", backgroundColor: color, WebkitMask: mono, mask: mono, ...style }}
        {...(props as object)}
      />
    );
  }
  return (
    <img
      src={variant === "dark" ? dark : icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default HaskellLogo;
