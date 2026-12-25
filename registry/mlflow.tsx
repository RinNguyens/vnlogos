// MLflow logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9Ii0wLjQ5IC0wLjQ5IDI0Ljk3IDI0Ljk3Ij48dGl0bGU+TUxmbG93PC90aXRsZT48cGF0aCBmaWxsPSIjNDNjOWVkIiBkPSJNMTguOTUgMi4xNzZhMTIuMDQ1IDEyLjA0NSAwIDAgMC0xNi4zOTMgMTcuMjlsMy42NjgtMi42OTRBNy41NzIgNy41NzIgMCAwIDEgMTIuMDQyIDQuNDV2Mi44NjdaIi8+PHBhdGggZmlsbD0iIzAxOTRlMiIgZD0iTTUuMDUgMjEuODI0YTEyLjA0NSAxMi4wNDUgMCAwIDAgMTYuMzkzLTE3LjI5bC0zLjY2OCAyLjY5NGE3LjU3MiA3LjU3MiAwIDAgMS01LjgxNyAxMi4zMjN2LTIuODY3WiIvPjwvc3ZnPgo=";

export type MlflowLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** MLflow, brand colour #0194E2. */
export function MlflowLogo({ size = 48, alt = "MLflow", style, ...props }: MlflowLogoProps) {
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

export default MlflowLogo;
