// AMD logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNlZDFjMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTE4LjMyIDkuMTQgMS41NiAxLjU2aDIuNTZ2Mi41NUwyNCAxNC44MVY5LjE0ek0yIDkuNTJsLTIgNC45NmgxLjNsLjM4LS45OEgzLjlsLjQuOThoMS4zNUwzLjQzIDkuNTJ6bTQuMiAwdjQuOTZoMS4yNXYtMy4xbDEuMzMgMS41NmguMmwxLjMzLTEuNTV2My4wOWgxLjI0VjkuNTJoLTEuMDhsLTEuNiAxLjg1TDcuMyA5LjUyem02LjMgMHY0Ljk2aDIuMDVjMS45OCAwIDIuODgtMS4wNSAyLjg4LTIuNDcgMC0xLjM2LS45NC0yLjQ5LTIuNzUtMi40OXptMS4yMy45MWguOGMxLjE2IDAgMS42Mi43MSAxLjYyIDEuNTcgMCAuNzMtLjM3IDEuNTctMS42MSAxLjU3aC0uODF6bS0xMC45OS4yNy44IDEuOTRIMnptMTcuMTQuMzEtMS42IDEuNnYyLjI1aDIuMjRsMS42LTEuNmgtMi4yNHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMTguMzIgOS4xNCAxLjU2IDEuNTZoMi41NnYyLjU1TDI0IDE0LjgxVjkuMTR6TTIgOS41MmwtMiA0Ljk2aDEuM2wuMzgtLjk4SDMuOWwuNC45OGgxLjM1TDMuNDMgOS41MnptNC4yIDB2NC45NmgxLjI1di0zLjFsMS4zMyAxLjU2aC4ybDEuMzMtMS41NXYzLjA5aDEuMjRWOS41MmgtMS4wOGwtMS42IDEuODVMNy4zIDkuNTJ6bTYuMyAwdjQuOTZoMi4wNWMxLjk4IDAgMi44OC0xLjA1IDIuODgtMi40NyAwLTEuMzYtLjk0LTIuNDktMi43NS0yLjQ5em0xLjIzLjkxaC44YzEuMTYgMCAxLjYyLjcxIDEuNjIgMS41NyAwIC43My0uMzcgMS41Ny0xLjYxIDEuNTdoLS44MXptLTEwLjk5LjI3LjggMS45NEgyem0xNy4xNC4zMS0xLjYgMS42djIuMjVoMi4yNGwxLjYtMS42aC0yLjI0eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type AmdLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** AMD, brand colour #ED1C24. */
export function AmdLogo({ size = 48, variant = "icon", color = "currentColor", alt = "AMD", style, ...props }: AmdLogoProps) {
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

export default AmdLogo;
