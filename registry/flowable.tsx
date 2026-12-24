// Flowable logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCAxMTkgMTE5Ij48cGF0aCBmaWxsPSIjZTg0YzNkIiBkPSJtMTIuMjcgMTE5IDI0LjAyLTI0LjAyaDMuNzhjNi4zMiAwIDExLjQ0LTUuMTMgMTEuNDQtMTEuNDR2LTMuNzlsMzAuODktMzAuOVY4Ni40YTguNiA4LjYgMCAwIDAgOC41NyA4LjU3IDguNiA4LjYgMCAwIDAgOC41OC04LjU4VjI5LjI2YTguNiA4LjYgMCAwIDAtMi40Mi03LjMgOC41IDguNSAwIDAgMC01LjM0LTIuNDhsLS44Mi0uMDNIMzIuNjRhOC41OCA4LjU4IDAgMCAwIDAgMTcuMTZoMzcuNzNsLTMwLjkgMzAuOUgzNS41YTExLjQ0IDExLjQ0IDAgMCAwLTExLjQ0IDExLjQ0djMuOTdMMCAxMDdjNC42LTE0IDQuNi0xNS4yOSA0LjYtMjAuNlYyOC4wM0EyOC4wMyAyOC4wMyAwIDAgMSAzMi42NCAwaDU4LjM0QTI4LjAzIDI4LjAzIDAgMCAxIDExOSAyOC4wM3Y1OC4zNmEyOC4wMyAyOC4wMyAwIDAgMS0yOC4wMyAyOC4wM0gzMi42NGMtNS4wMSAwLTYuMjUgMC0yMC4zNyA0LjU4Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMTkiIGhlaWdodD0iMTE5IiBmaWxsPSJub25lIiB2aWV3Qm94PSIwIDAgMTE5IDExOSI+PHBhdGggZmlsbD0iI2ZmZiIgZD0ibTEyLjI2NiAxMTkgMjQuMDItMjQuMDI1aDMuNzg1YzYuMzE2IDAgMTEuNDM1LTUuMTIgMTEuNDM1LTExLjQzNXYtMy43ODhsMzAuODkxLTMwLjg5OFY4Ni40YTguNTggOC41OCAwIDAgMCA4LjU3NCA4LjU3NSA4LjU4NCA4LjU4NCAwIDAgMCA4LjU4Mi04LjU4MnYtNTcuMTNhOC41NyA4LjU3IDAgMCAwLTIuNDI2LTcuMjk1IDguNTQgOC41NCAwIDAgMC01LjMzNy0yLjQ4NCA5IDkgMCAwIDAtLjgyLS4wMzhIMzIuNjM2YTguNTg0IDguNTg0IDAgMCAwIDAgMTcuMTY3aDM3LjczTDM5LjQ3MiA2Ny41MDloLTMuOTc3Yy02LjMxNiAwLTExLjQzNSA1LjEyLTExLjQzNSAxMS40Mzd2My45NzdMMCAxMDYuOTkyYzQuNjA2LTEzLjk5IDQuNjA2LTE1LjI4NSA0LjYwNi0yMC42MDFWMjguMDI4QzQuNjA2IDEyLjU1IDE3LjE1NiAwIDMyLjYzNSAwSDkwLjk3QzEwNi40NTIgMCAxMTkgMTIuNTUgMTE5IDI4LjAyOHY1OC4zNjNjMCAxNS40OC0xMi41NDggMjguMDI4LTI4LjAzIDI4LjAyOEgzMi42MzZjLTUuMDA2LjAwOS02LjI0My4wMDktMjAuMzY5IDQuNTgxIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCAxMTkgMTE5Ij48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Im0xMi4yNyAxMTkgMjQuMDItMjQuMDJoMy43OGM2LjMyIDAgMTEuNDQtNS4xMyAxMS40NC0xMS40NHYtMy43OWwzMC44OS0zMC45Vjg2LjRhOC42IDguNiAwIDAgMCA4LjU3IDguNTcgOC42IDguNiAwIDAgMCA4LjU4LTguNThWMjkuMjZhOC42IDguNiAwIDAgMC0yLjQyLTcuMyA4LjUgOC41IDAgMCAwLTUuMzQtMi40OGwtLjgyLS4wM0gzMi42NGE4LjU4IDguNTggMCAwIDAgMCAxNy4xNmgzNy43M2wtMzAuOSAzMC45SDM1LjVhMTEuNDQgMTEuNDQgMCAwIDAtMTEuNDQgMTEuNDR2My45N0wwIDEwN2M0LjYtMTQgNC42LTE1LjI5IDQuNi0yMC42VjI4LjAzQTI4LjAzIDI4LjAzIDAgMCAxIDMyLjY0IDBoNTguMzRBMjguMDMgMjguMDMgMCAwIDEgMTE5IDI4LjAzdjU4LjM2YTI4LjAzIDI4LjAzIDAgMCAxLTI4LjAzIDI4LjAzSDMyLjY0Yy01LjAxIDAtNi4yNSAwLTIwLjM3IDQuNTgiLz48L3N2Zz4K\") center / contain no-repeat";

export type FlowableLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Flowable, brand colour #E84C3D. */
export function FlowableLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Flowable", style, ...props }: FlowableLogoProps) {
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

export default FlowableLogo;
