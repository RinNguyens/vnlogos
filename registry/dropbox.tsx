// Dropbox logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIxOCI+PHBhdGggZmlsbD0iIzAwNjFmZiIgZD0iTTYzLjk5NSAwIDAgNDAuNzcxbDYzLjk5NSA0MC43NzJMMTI4IDQwLjc3ek0xOTIgMGwtNjQgNDAuNzc1IDY0IDQwLjc3NSA2NC00MC43NzV6TTAgMTIyLjMyMWw2My45OTUgNDAuNzcyTDEyOCAxMjIuMzIgNjMuOTk1IDgxLjU1ek0xOTIgODEuNTVsLTY0IDQwLjc3NSA2NCA0MC43NzQgNjQtNDAuNzc0ek02NCAxNzYuNzcxbDY0LjAwNSA0MC43NzJMMTkyIDE3Ni43NyAxMjguMDA1IDEzNnoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNiAxLjgwNyAwIDUuNjI5bDYgMy44MjIgNi4wMDEtMy44MjJ6bTEyIDAtNiAzLjgyMiA2IDMuODIyIDYtMy44MjJ6TTAgMTMuMjc0bDYgMy44MjIgNi4wMDEtMy44MjJMNiA5LjQ1MnptMTgtMy44MjItNiAzLjgyMiA2IDMuODIyIDYtMy44MjJ6TTYgMTguMzcxbDYuMDAxIDMuODIyIDYtMy44MjItNi0zLjgyMnoiLz48L3N2Zz4K\") center / contain no-repeat";

export type DropboxLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Dropbox, brand colour #0061FF. */
export function DropboxLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Dropbox", style, ...props }: DropboxLogoProps) {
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
      src={icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default DropboxLogo;
