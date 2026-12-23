// CARV logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImNhcnYtYyI+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI1IiByPSIxMjUiLz48L2NsaXBQYXRoPjwvZGVmcz48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIgZmlsbD0iIzcxM2ZmZSIvPjxnIGNsaXAtcGF0aD0idXJsKCNjYXJ2LWMpIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTEwIDc5LjZjLTM4LjIgMzUuOC0zNSAzMi44LTM1IDMzLjQgMCAuNSA2NiA2Mi42IDY2LjcgNjIuN3EuNCAwIDIuNy0yLjFjMS4yLTEuMyA4LjYtOC4yIDE2LjQtMTUuNmEyNDQgMjQ0IDAgMCAwIDE0LjItMTMuN2MwLS42LjMtLjItMTAuNy0xMC42LTYuMy02LTktOC43LTktOXEuMy0uMi02LjEtNi4yYy0zLjQtMy4yLTYuMi02LTYuMS02LjEgMC0uMiA3LjItNyAxNi0xNS4yQTQ0NSA0NDUgMCAwIDAgMTc1IDgxLjhxMC0uNS0xLjItMS41TDE0MS42IDUwYy0uMiAwLTE0LjQgMTMuMy0zMS42IDI5LjUiLz48cGF0aCBmaWxsPSIjY2FiM2ZmIiBkPSJNNzUgMTI1djEyLjRsMzMuMiAzMS4xIDMzLjMgMzEuMnEuMyAwIC43LS4zYy40LS40LjUtMS4yLjQtMTJ2LTEycS4zLS45LS43LS44Yy0uNiAwLTkuNi04LjMtNjUuMi02MC42bC0xLjctMS41eiIvPjxwYXRoIGZpbGw9IiNhYjg3ZmYiIGQ9Ik0xNTguNCA5Ni44Yy05IDguNC0xNi4zIDE1LjQtMTYuMyAxNS42LS4xLjEgMi44IDMgNi40IDYuNGw2LjUgNi4xLjctLjZjMTUuNS0xNC41IDE5LTE4IDE5LjItMTguNC4yLS44LjEtMjQuNCAwLTI0LjQtLjIgMC03LjYgNi45LTE2LjUgMTUuM20zLjcgNTktMTYuNyAxNS43LTMuOSAzLjh2OS40bC4yIDEyLjMuMiAyLjggMTYuNS0xNS41IDE2LjYtMTUuNnYtMjQuOXoiLz48L2c+PC9zdmc+Cg==";

export type CarvLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** CARV, brand colour #713FFE. */
export function CarvLogo({ size = 48, alt = "CARV", style, ...props }: CarvLogoProps) {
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

export default CarvLogo;
