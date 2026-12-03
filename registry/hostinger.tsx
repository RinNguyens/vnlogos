// Hostinger logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM2NzNkZTYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE2LjQxNSAwdjcuMTZsNS43ODUgMy4zODRWMi45NDl6TTEuOCAwdjExLjIzN2gxOC44MTVMMTQuODkgOC4wOWwtNy40NTctLjAwM1YzLjAyNHptMTQuNjE1IDIwLjg5NHYtNS4wMTlsLTcuNTE0LS4wMDVjLjAwNy4wMzMtNS44Mi0zLjE5Ny01LjgyLTMuMTk3bDE5LjExOS4wOTFWMjR6TTEuOCAxMy41NTF2Ny4zNDNsNS42MzMgMi45NDl2LTYuOTg4eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTYuNDE1IDB2Ny4xNmw1Ljc4NSAzLjM4NFYyLjk0OXpNMS44IDB2MTEuMjM3aDE4LjgxNUwxNC44OSA4LjA5bC03LjQ1Ny0uMDAzVjMuMDI0em0xNC42MTUgMjAuODk0di01LjAxOWwtNy41MTQtLjAwNWMuMDA3LjAzMy01LjgyLTMuMTk3LTUuODItMy4xOTdsMTkuMTE5LjA5MVYyNHpNMS44IDEzLjU1MXY3LjM0M2w1LjYzMyAyLjk0OXYtNi45ODh6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type HostingerLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Hostinger, brand colour #673DE6. */
export function HostingerLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Hostinger", style, ...props }: HostingerLogoProps) {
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

export default HostingerLogo;
