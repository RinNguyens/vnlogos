// AWS API Gateway logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkFXUyBBUEkgR2F0ZXdheTwvdGl0bGU+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJhd3MtYXBpLWdhdGV3YXktYSIgeDE9IjAlIiB4Mj0iMTAwJSIgeTE9IjEwMCUiIHkyPSIwJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2IwMDg0ZCIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2ZmNGY4YiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9InVybCgjYXdzLWFwaS1nYXRld2F5LWEpIiBkPSJNMCAwaDI1NnYyNTZIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTA5IDE3OGg5LjR2LTYuNEgxMDl6bTE1LjggMGg5LjZ2LTYuNGgtOS42ek04Ni40IDQ2LjggNDQuOCA2Ny41djEyOC4zbDQxLjYgMTR6bTYuNCA0MC45djgzLjloOS42djYuNGgtOS42djM2LjRhMyAzIDAgMCAxLTEuMyAyLjYgMyAzIDAgMCAxLTMgLjRsLTQ4LTE2LjJhMyAzIDAgMCAxLTIuMS0zVjY1LjRxMC0yIDEuOC0zbDQ4LTIzLjhhMyAzIDAgMCAxIDMgLjIgMyAzIDAgMCAxIDEuNiAyLjd2MzkuNmg5LjZ2Ni41em00OCA5MC4zaDkuNnYtNi40aC05LjZ6bS4yLTkwLjNoOS40di02LjVIMTQxem0tMTYgMGg5LjR2LTYuNUgxMjV6bS0xNiAwaDkuNHYtNi41SDEwOXptMTAyLjItMjAuMi00MS42LTIwLjd2MTYzbDQxLjYtMTR6bTYuNCAxMzAuNmEzIDMgMCAwIDEtMi4yIDMuMWwtNDggMTYuMmEzIDMgMCAwIDEtMi45LS40IDMgMyAwIDAgMS0xLjMtMi42VjE3OEgxNTd2LTYuNGg2LjJ2LTg0SDE1N3YtNi40aDYuMlY0MS42cTAtMS42IDEuNS0yLjdhMyAzIDAgMCAxIDMuMS0uMmw0OCAyMy45YTMgMyAwIDAgMSAxLjggMi45em0tODAuMi05MC02LTIuMi0xNiA0MiA2IDIuMnptMjEuNyAyMC42YTMgMyAwIDAgMCAwLTQuNmwtMTIuOC0xMi45LTQuNiA0LjYgMTAuNiAxMC42LTEwLjYgMTAuNiA0LjYgNC42em0tNDkuNCAxMi45LTEyLjgtMTNhMyAzIDAgMCAxIDAtNC41bDEyLjgtMTIuOSA0LjYgNC42LTEwLjYgMTAuNiAxMC42IDEwLjZ6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkFXUyBBUEkgR2F0ZXdheTwvdGl0bGU+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJhd3MtYXBpLWdhdGV3YXktYSIgeDE9IjAlIiB4Mj0iMTAwJSIgeTE9IjEwMCUiIHkyPSIwJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2JmMDk1MyIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2ZmNGY4YiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9InVybCgjYXdzLWFwaS1nYXRld2F5LWEpIiBkPSJNMCAwaDI1NnYyNTZIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTA5IDE3OGg5LjR2LTYuNEgxMDl6bTE1LjggMGg5LjZ2LTYuNGgtOS42ek04Ni40IDQ2LjggNDQuOCA2Ny41djEyOC4zbDQxLjYgMTR6bTYuNCA0MC45djgzLjloOS42djYuNGgtOS42djM2LjRhMyAzIDAgMCAxLTEuMyAyLjYgMyAzIDAgMCAxLTMgLjRsLTQ4LTE2LjJhMyAzIDAgMCAxLTIuMS0zVjY1LjRxMC0yIDEuOC0zbDQ4LTIzLjhhMyAzIDAgMCAxIDMgLjIgMyAzIDAgMCAxIDEuNiAyLjd2MzkuNmg5LjZ2Ni41em00OCA5MC4zaDkuNnYtNi40aC05LjZ6bS4yLTkwLjNoOS40di02LjVIMTQxem0tMTYgMGg5LjR2LTYuNUgxMjV6bS0xNiAwaDkuNHYtNi41SDEwOXptMTAyLjItMjAuMi00MS42LTIwLjd2MTYzbDQxLjYtMTR6bTYuNCAxMzAuNmEzIDMgMCAwIDEtMi4yIDMuMWwtNDggMTYuMmEzIDMgMCAwIDEtMi45LS40IDMgMyAwIDAgMS0xLjMtMi42VjE3OEgxNTd2LTYuNGg2LjJ2LTg0SDE1N3YtNi40aDYuMlY0MS42cTAtMS42IDEuNS0yLjdhMyAzIDAgMCAxIDMuMS0uMmw0OCAyMy45YTMgMyAwIDAgMSAxLjggMi45em0tODAuMi05MC02LTIuMi0xNiA0MiA2IDIuMnptMjEuNyAyMC42YTMgMyAwIDAgMCAwLTQuNmwtMTIuOC0xMi45LTQuNiA0LjYgMTAuNiAxMC42LTEwLjYgMTAuNiA0LjYgNC42em0tNDkuNCAxMi45LTEyLjgtMTNhMyAzIDAgMCAxIDAtNC41bDEyLjgtMTIuOSA0LjYgNC42LTEwLjYgMTAuNiAxMC42IDEwLjZ6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48ZGVmcz48bWFzayBpZD0iYXdzLWFwaS1nYXRld2F5LW1vbm8tY3V0IiB3aWR0aD0iMjU2IiBoZWlnaHQ9IjI1NiIgeD0iMCIgeT0iMCIgbWFza1VuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PGcgZmlsbD0iI2ZmZiI+PHRpdGxlPkFXUyBBUEkgR2F0ZXdheTwvdGl0bGU+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTAgMGgyNTZ2MjU2SDB6Ii8+PHBhdGggZmlsbD0iIzAwMCIgZD0iTTEwOSAxNzhoOS40di02LjRIMTA5em0xNS44IDBoOS42di02LjRoLTkuNnpNODYuNCA0Ni44IDQ0LjggNjcuNXYxMjguM2w0MS42IDE0em02LjQgNDAuOXY4My45aDkuNnY2LjRoLTkuNnYzNi40YTMgMyAwIDAgMS0xLjMgMi42IDMgMyAwIDAgMS0zIC40bC00OC0xNi4yYTMgMyAwIDAgMS0yLjEtM1Y2NS40cTAtMiAxLjgtM2w0OC0yMy44YTMgMyAwIDAgMSAzIC4yIDMgMyAwIDAgMSAxLjYgMi43djM5LjZoOS42djYuNXptNDggOTAuM2g5LjZ2LTYuNGgtOS42em0uMi05MC4zaDkuNHYtNi41SDE0MXptLTE2IDBoOS40di02LjVIMTI1em0tMTYgMGg5LjR2LTYuNUgxMDl6bTEwMi4yLTIwLjItNDEuNi0yMC43djE2M2w0MS42LTE0em02LjQgMTMwLjZhMyAzIDAgMCAxLTIuMiAzLjFsLTQ4IDE2LjJhMyAzIDAgMCAxLTIuOS0uNCAzIDMgMCAwIDEtMS4zLTIuNlYxNzhIMTU3di02LjRoNi4ydi04NEgxNTd2LTYuNGg2LjJWNDEuNnEwLTEuNiAxLjUtMi43YTMgMyAwIDAgMSAzLjEtLjJsNDggMjMuOWEzIDMgMCAwIDEgMS44IDIuOXptLTgwLjItOTAtNi0yLjItMTYgNDIgNiAyLjJ6bTIxLjcgMjAuNmEzIDMgMCAwIDAgMC00LjZsLTEyLjgtMTIuOS00LjYgNC42IDEwLjYgMTAuNi0xMC42IDEwLjYgNC42IDQuNnptLTQ5LjQgMTIuOS0xMi44LTEzYTMgMyAwIDAgMSAwLTQuNWwxMi44LTEyLjkgNC42IDQuNi0xMC42IDEwLjYgMTAuNiAxMC42eiIvPjwvZz48L21hc2s+PC9kZWZzPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTAgMGgyNTZ2MjU2SDB6IiBtYXNrPSJ1cmwoI2F3cy1hcGktZ2F0ZXdheS1tb25vLWN1dCkiLz48L3N2Zz4K\") center / contain no-repeat";

export type AwsApiGatewayLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** AWS API Gateway, brand colour #B0084D. */
export function AwsApiGatewayLogo({ size = 48, variant = "icon", color = "currentColor", alt = "AWS API Gateway", style, ...props }: AwsApiGatewayLogoProps) {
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

export default AwsApiGatewayLogo;
