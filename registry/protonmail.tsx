// Proton Mail logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM2ZDRhZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTE1LjI0IDguOTk4IDMuNjU2LTMuMDczdjE1LjgxSDIuNDgyQzEuMTEgMjEuNzM1IDAgMjAuNjA5IDAgMTkuMjIzVjYuOTQ0bDcuNTggNi4zOGEyLjE4NiAyLjE4NiAwIDAgMCAyLjg3MS0uMDQybDQuNzkyLTQuMjg0em0tNS40NTYgMy41MzggMS44MDktMS42MTZhMi40NCAyLjQ0IDAgMCAxLTEuMTc4LS41MzNMLjkwNSAyLjM5NUEuNTUyLjU1MiAwIDAgMCAwIDIuODI2djIuODExbDguMjI2IDYuOTIzYTEuMTg2IDEuMTg2IDAgMCAwIDEuNTU4LS4wMjRNMjMuODcxIDIuNDYzYS41NS41NSAwIDAgMC0uNzc2LS4wNjhsLTMuMTk5IDIuNjg4djE2LjY1M2gxLjYyM2MxLjM3MSAwIDIuNDgxLTEuMTI3IDIuNDgxLTIuNTEzVjIuODI0YS41NS41NSAwIDAgMC0uMTI5LS4zNnoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMTUuMjQgOC45OTggMy42NTYtMy4wNzN2MTUuODFIMi40ODJDMS4xMSAyMS43MzUgMCAyMC42MDkgMCAxOS4yMjNWNi45NDRsNy41OCA2LjM4YTIuMTg2IDIuMTg2IDAgMCAwIDIuODcxLS4wNDJsNC43OTItNC4yODR6bS01LjQ1NiAzLjUzOCAxLjgwOS0xLjYxNmEyLjQ0IDIuNDQgMCAwIDEtMS4xNzgtLjUzM0wuOTA1IDIuMzk1QS41NTIuNTUyIDAgMCAwIDAgMi44MjZ2Mi44MTFsOC4yMjYgNi45MjNhMS4xODYgMS4xODYgMCAwIDAgMS41NTgtLjAyNE0yMy44NzEgMi40NjNhLjU1LjU1IDAgMCAwLS43NzYtLjA2OGwtMy4xOTkgMi42ODh2MTYuNjUzaDEuNjIzYzEuMzcxIDAgMi40ODEtMS4xMjcgMi40ODEtMi41MTNWMi44MjRhLjU1LjU1IDAgMCAwLS4xMjktLjM2eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type ProtonmailLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Proton Mail, brand colour #6D4AFF. */
export function ProtonmailLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Proton Mail", style, ...props }: ProtonmailLogoProps) {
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

export default ProtonmailLogo;
