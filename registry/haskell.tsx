// Haskell logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE4MSI+PHBhdGggZmlsbD0iIzQ1M2E2MiIgZD0ibTAgMTgwLjYgNjAuMi05MC4zTDAgMGg0NS4ybDYwLjIgOTAuMy02MC4yIDkwLjN6Ii8+PHBhdGggZmlsbD0iIzVlNTA4NiIgZD0ibTYwLjIgMTgwLjYgNjAuMy05MC4zTDYwLjIgMGg0NS4yTDIyNiAxODAuNmgtNDUuMmwtMzcuNi01Ni40LTM3LjcgNTYuNHoiLz48cGF0aCBmaWxsPSIjOGY0ZThiIiBkPSJtMjA1LjggMTI4LTIwLTMwLjJIMjU2VjEyOHptLTMwLjEtNDUuMi0yMC0zMC4xSDI1NnYzMHoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE4MSI+PHBhdGggZmlsbD0iIzY3NTY5MiIgZD0ibTAgMTgwLjYgNjAuMi05MC4zTDAgMGg0NS4ybDYwLjIgOTAuMy02MC4yIDkwLjN6Ii8+PHBhdGggZmlsbD0iIzY1NTY5MCIgZD0ibTYwLjIgMTgwLjYgNjAuMy05MC4zTDYwLjIgMGg0NS4yTDIyNiAxODAuNmgtNDUuMmwtMzcuNi01Ni40LTM3LjcgNTYuNHoiLz48cGF0aCBmaWxsPSIjOGY0ZThiIiBkPSJtMjA1LjggMTI4LTIwLTMwLjJIMjU2VjEyOHptLTMwLjEtNDUuMi0yMC0zMC4xSDI1NnYzMHoiLz48L3N2Zz4K";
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
