// Flatpak logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM0YTkwZDkiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDBxLS44NSAwLTEuNjEuNDNsLTcuNiA0LjRBMy4yIDMuMiAwIDAgMCAxLjE4IDcuNnY4Ljc4YzAgMS4xNS42IDIuMjEgMS42IDIuNzlsNy42MSA0LjM5YTMuMiAzLjIgMCAwIDAgMy4yMiAwbDcuNi00LjRhMy4yIDMuMiAwIDAgMCAxLjYxLTIuNzhWNy42MWEzLjIgMy4yIDAgMCAwLTEuNi0yLjc5TDEzLjYuNDNBMyAzIDAgMCAwIDEyIDBtMCAyLjM2cS4yMyAwIC40My4xMWw3LjYgNC40cS4yLjExLjMyLjNMMTIgMTJ2OS42NGExIDEgMCAwIDEtLjQzLS4xMWwtNy42LTQuNGEuOS45IDAgMCAxLS40NC0uNzRWNy42MXEwLS4yMy4xMi0uNDNMMTIgMTJaIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMHEtLjg1IDAtMS42MS40M2wtNy42IDQuNEEzLjIgMy4yIDAgMCAwIDEuMTggNy42djguNzhjMCAxLjE1LjYgMi4yMSAxLjYgMi43OWw3LjYxIDQuMzlhMy4yIDMuMiAwIDAgMCAzLjIyIDBsNy42LTQuNGEzLjIgMy4yIDAgMCAwIDEuNjEtMi43OFY3LjYxYTMuMiAzLjIgMCAwIDAtMS42LTIuNzlMMTMuNi40M0EzIDMgMCAwIDAgMTIgMG0wIDIuMzZxLjIzIDAgLjQzLjExbDcuNiA0LjRxLjIuMTEuMzIuM0wxMiAxMnY5LjY0YTEgMSAwIDAgMS0uNDMtLjExbC03LjYtNC40YS45LjkgMCAwIDEtLjQ0LS43NFY3LjYxcTAtLjIzLjEyLS40M0wxMiAxMloiLz48L3N2Zz4K\") center / contain no-repeat";

export type FlatpakLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Flatpak, brand colour #4A90D9. */
export function FlatpakLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Flatpak", style, ...props }: FlatpakLogoProps) {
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

export default FlatpakLogo;
