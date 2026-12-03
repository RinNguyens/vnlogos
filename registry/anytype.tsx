// Anytype logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZjZhN2IiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTUuMzMzIDBoMTMuMzM0QTUuMzIgNS4zMiAwIDAgMSAyNCA1LjMzM3YxMy4zMzRBNS4zMiA1LjMyIDAgMCAxIDE4LjY2NyAyNEg1LjMzM0E1LjMyIDUuMzIgMCAwIDEgMCAxOC42NjdWNS4zMzNBNS4zMiA1LjMyIDAgMCAxIDUuMzMzIDBtMTAuMzM0IDcuNjY3di0zSDYuMzQ0djN6bTAgMHYxMS42NjZoM1Y3LjY2N1pNOS41IDE5LjMzM2E0LjgzMyA0LjgzMyAwIDEgMCAwLTkuNjY2IDQuODMzIDQuODMzIDAgMCAwIDAgOS42NjYiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNS4zMzMgMGgxMy4zMzRBNS4zMiA1LjMyIDAgMCAxIDI0IDUuMzMzdjEzLjMzNEE1LjMyIDUuMzIgMCAwIDEgMTguNjY3IDI0SDUuMzMzQTUuMzIgNS4zMiAwIDAgMSAwIDE4LjY2N1Y1LjMzM0E1LjMyIDUuMzIgMCAwIDEgNS4zMzMgMG0xMC4zMzQgNy42Njd2LTNINi4zNDR2M3ptMCAwdjExLjY2NmgzVjcuNjY3Wk05LjUgMTkuMzMzYTQuODMzIDQuODMzIDAgMSAwIDAtOS42NjYgNC44MzMgNC44MzMgMCAwIDAgMCA5LjY2NiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type AnytypeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Anytype, brand colour #FF6A7B. */
export function AnytypeLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Anytype", style, ...props }: AnytypeLogoProps) {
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

export default AnytypeLogo;
