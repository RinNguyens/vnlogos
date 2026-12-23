// Rootstock Infrastructure Framework logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjMgMyAyNDQgMjQ0Ij48ZGVmcz48Y2xpcFBhdGggaWQ9InJvb3RzdG9jay1pbmZyYXN0cnVjdHVyZS1mcmFtZXdvcmstYyI+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI1IiByPSIxMjIiLz48L2NsaXBQYXRoPjwvZGVmcz48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyMiIgZmlsbD0iIzRiNWNmMCIvPjxnIGNsaXAtcGF0aD0idXJsKCNyb290c3RvY2staW5mcmFzdHJ1Y3R1cmUtZnJhbWV3b3JrLWMpIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNNjAuNiA1OS44djI3LjZoMzMuN2wzMy43LjEuMy43Yy4zLjguMyAyMi45IDAgMjUuMmExMCAxMCAwIDAgMS01LjUgNy42bC0xLjQuNi0xMC41LjJjLTEwLjIgMC0xMC42LjEtMTEuNy42cS0yLjggMS4zLTQgMy44bC0uOCAxLjctLjEgMTAuM2MwIDcuNiAwIDEwLjguMiAxMS45YTggOCAwIDAgMCAzIDQuNmMyIDEuNSAyLjUgMS42IDEzLjkgMS42IDkuOCAwIDEwLjQgMCAxMS43LS42cTIuOS0xIDQuMy0zLjRsLjctMS40LjItMTAuMmMuMS05LjguMS0xMC4xLjctMTEuNmExMSAxMSAwIDAgMSA2LjYtNi42YzEuNS0uNiAxLjYtLjYgMTQtLjcgMTAuNCAwIDEyLjMgMCAxMi42LjNzLjMgOC43LjQgMzRWMTkwaDI3LjhWNTkuNmgtNjQuOWMtNTEuNy0uMS02NC44IDAtNjQuOS4ybTEzLjIgOTYuOGExNyAxNyAwIDAgMC0xMy40IDE2LjhBMTYuOCAxNi44IDAgMCAwIDgxLjYgMTkwYTE3LjIgMTcuMiAwIDAgMC03LjgtMzMuNCIvPjwvZz48L3N2Zz4K";

export type RootstockInfrastructureFrameworkLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Rootstock Infrastructure Framework, brand colour #4B5CF0. */
export function RootstockInfrastructureFrameworkLogo({ size = 48, alt = "Rootstock Infrastructure Framework", style, ...props }: RootstockInfrastructureFrameworkLogoProps) {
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

export default RootstockInfrastructureFrameworkLogo;
