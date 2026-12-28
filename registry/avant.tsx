// Avant logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjY5IDUyIDM2MyAzOTciPjxwYXRoIGQ9Im0yNTAuNSAxMzUgOTYuMyA5NEg0MzJMMjUwLjUgNTIgNjkgMjI5aDg1LjJ6bTk2LjMgMTMzLjQtOTYuMyA5NS44LTk2LjMtOTUuOEg2OUwyNTAuNSA0NDkgNDMyIDI2OC40eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjY5IDUyIDM2MyAzOTciPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0ibTI1MC41IDEzNSA5Ni4zIDk0SDQzMkwyNTAuNSA1MiA2OSAyMjloODUuMnptOTYuMyAxMzMuNC05Ni4zIDk1LjgtOTYuMy05NS44SDY5TDI1MC41IDQ0OSA0MzIgMjY4LjR6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type AvantLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Avant, brand colour #000000. */
export function AvantLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Avant", style, ...props }: AvantLogoProps) {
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

export default AvantLogo;
