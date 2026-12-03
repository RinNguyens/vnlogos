// DataCamp logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwM2VmNjIiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyLjk0NiAxOC4xNTF2LTUuMjM5TDIxLjIwOSA4LjIgMTkuMiA3LjA0OGwtNi4yNTQgMy41NjdWNS4zNmMwLS4zNTYtLjE5Mi0uNjg5LS41LS44NjZMNC45MjIuMTc3YTEuNDMgMS40MyAwIDAgMC0xLjQ1NS4wNDQgMS40NCAxLjQ0IDAgMCAwLS42NzYgMS4yMjR2MTQuNzc3QTEuNDQgMS40NCAwIDAgMCA0LjkyIDE3LjQ5bDYuMDMyLTMuNDR2NC42ODNhMSAxIDAgMCAwIC41MDQuODY3bDcuNzMgNC40IDIuMDEtMS4xNTJ6TTEwLjk1MyA1LjkzOHY1LjgxNEw0Ljc4NSAxNS4yN1YyLjRsNi4xNjggMy41Mzl6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuOTQ2IDE4LjE1MXYtNS4yMzlMMjEuMjA5IDguMiAxOS4yIDcuMDQ4bC02LjI1NCAzLjU2N1Y1LjM2YzAtLjM1Ni0uMTkyLS42ODktLjUtLjg2Nkw0LjkyMi4xNzdhMS40MyAxLjQzIDAgMCAwLTEuNDU1LjA0NCAxLjQ0IDEuNDQgMCAwIDAtLjY3NiAxLjIyNHYxNC43NzdBMS40NCAxLjQ0IDAgMCAwIDQuOTIgMTcuNDlsNi4wMzItMy40NHY0LjY4M2ExIDEgMCAwIDAgLjUwNC44NjdsNy43MyA0LjQgMi4wMS0xLjE1MnpNMTAuOTUzIDUuOTM4djUuODE0TDQuNzg1IDE1LjI3VjIuNGw2LjE2OCAzLjUzOXoiLz48L3N2Zz4K\") center / contain no-repeat";

export type DatacampLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** DataCamp, brand colour #03EF62. */
export function DatacampLogo({ size = 48, variant = "icon", color = "currentColor", alt = "DataCamp", style, ...props }: DatacampLogoProps) {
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

export default DatacampLogo;
