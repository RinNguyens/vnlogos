// Recoil logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDU5NiI+PHRpdGxlPlJlY29pbDwvdGl0bGU+PHBhdGggZmlsbD0iIzFjMWUyMSIgZD0iTTEyOCAwYTUwLjMgNTAuMyAwIDAgMSAyMCA5Ni43bC0uNi4yVjExOGMwIDIwLjUgMTUuMiAzOCAzNS41IDQwLjhoLjZsNiAuOGMzMyA0LjIgNTguNSAyNy44IDY1IDYwLjRzLTcuNyA2NC4yLTM2LjQgODAuOXEtMTkuNiAxMS4xLTQxLjcgMTMuNGwtLjguMS05MS40IDguNnEtMTQgMS4zLTI2LjIgOC40YTM1IDM1IDAgMCAwLTE3LjMgMzguNEEzNSAzNSAwIDAgMCA3MSAzOTguNWw2LjcuOGE4MSA4MSAwIDAgMSA3MC45IDc5LjJ2MjAuOWE1MC40IDUwLjQgMCAxIDEtNDAuMy0uMmwuNS0uMnYtMTkuM2MwLTIwLjUtMTUuMi0zOC0zNS41LTQwLjhoLS42bC02LS45YTc1IDc1IDAgMCAxLTY1LTYwLjNBNzUgNzUgMCAwIDEgMzggMjk3cTE5LjQtMTEuMiA0MS43LTEzLjVoLjdsOTEuNC04LjZxMTQtMS4zIDI2LjItOC40YTM1IDM1IDAgMCAwIDE3LjMtMzguNSAzNSAzNSAwIDAgMC0zMC4zLTI4LjZsLTYuNy0uOGE4MSA4MSAwIDAgMS03MC45LTc5LjJ2LTIzQTUwLjQgNTAuNCAwIDAgMSAxMjggMG02MC41IDMzNyAyOC4zIDMwLjlhMTI2IDEyNiAwIDAgMSAzMi45IDg0djFoLTM5LjljMC0yMS40LTcuOC00MS44LTIyLTU3LjdsLS40LS41LTQ4LTUyLjYgMzguMy0zLjYgMS4yLS4xcTQuNC0uNSA4LjYtMS4yek00Mi43IDE0My41YzAgMjEuNCA3LjggNDEuOCAyMiA1Ny42bC41LjUgNDggNTIuOC0zNS4zIDMuMy0xLjEuMXEtNS44LjYtMTEuNSAxLjdsLTEgLjItMjguNS0zMS4yYy0yMS0yMy0zMi43LTUyLjktMzIuOS04NHYtMXoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDU5NiI+PHRpdGxlPlJlY29pbDwvdGl0bGU+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTEyOC4wMSAwYTUwLjM0IDUwLjM0IDAgMCAxIDUwLjM2IDUwLjM2IDUwLjQgNTAuNCAwIDAgMS0zMC41MiA0Ni4yOWwtLjU0LjIzdjIxLjIxYTQxLjMgNDEuMyAwIDAgMCAzNS40NyA0MC43NmwuNjEuMDggNi4wOC44YzMyLjkxIDQuMTYgNTguNDIgMjcuODIgNjQuOTYgNjAuMzNzLTcuNzMgNjQuMjQtMzYuNDggODAuOWExMDUgMTA1IDAgMCAxLTQxLjY4IDEzLjQ3bC0uNzQuMDctOTEuNCA4LjU5Yy05LjMyLjg2LTE4LjEgMy43LTI2LjIzIDguNC0xNi42IDkuNTgtMTkuODMgMjYuMTYtMTcuMzIgMzguNDUgMi40OSAxMi4xNyAxMS43NyAyNi4wMyAzMC4zNiAyOC42MWw2LjY1Ljg3YzQwLjA0IDQuOTcgNzAuMyAzOC45IDcwLjkgNzkuMTR2MjAuOTJhNTAuMzQgNTAuMzQgMCAwIDEtMjAuMzUgOTYuNDIgNTAuMzQgNTAuMzQgMCAwIDEtMTkuOTctOTYuNmwuNTQtLjIydi0xOS4zYTQxLjMgNDEuMyAwIDAgMC0zNS40Ni00MC43NmwtLjYyLS4wOC02LjA4LS44Yy0zMi45LTQuMTYtNTguNDItMjcuODItNjQuOTYtNjAuMzMtNi42LTMyLjUxIDcuNzMtNjQuMjQgMzYuNDgtODAuODlhMTA1IDEwNSAwIDAgMSA0MS42OS0xMy40N2wuNzQtLjA4IDkxLjQtOC41OWE2NCA2NCAwIDAgMCAyNi4yMy04LjM5YzE2LjU4LTkuNTggMTkuODItMjYuMTcgMTcuMzEtMzguNDYtMi40OC0xMi4xNy0xMS43Ny0yNi4wMi0zMC4zNi0yOC42bC02LjY1LS44OGMtNDAuMDQtNC45Ny03MC4zLTM4LjktNzAuOS03OS4xM1Y5Ni4zNUE1MC4zNCA1MC4zNCAwIDAgMSAxMjguMDEgMG02MC41MiAzMzYuOTcgMjguMjIgMzAuOTNjMjEgMjMuMSAzMi42OCA1Mi44NiAzMi45MSA4My45N3YuOTVoLTM5Ljg1YTg2LjIgODYuMiAwIDAgMC0yMi4wMy01Ny42MWwtLjQzLS40OC00Ny45OC01Mi42IDM4LjMzLTMuNjQgMS4yLS4xNHE0LjMzLS40NiA4LjU4LTEuMnpNNDIuNyAxNDMuNTRhODYuMiA4Ni4yIDAgMCAwIDIyLjAzIDU3LjZsLjQzLjQ5IDQ4LjExIDUyLjczLTM1LjQyIDMuMzctMS4wNS4xcS01LjguNTUtMTEuNDcgMS42OGwtMS4wMi4yLTI4LjQ5LTMxLjI1YTEyNiAxMjYgMCAwIDEtMzIuOS04My45OHYtLjk0eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTcuMDkgOC44NmEzIDMgMCAwIDAtMi42MS0yLjQzbC0uMjUtLjAzYTEuNjYgMS42NiAwIDAgMS0xLjQ1LTEuNjRWMy45YTIuMDMgMi4wMyAwIDEgMC0xLjYtLjAydi44N0EzLjI2IDMuMjYgMCAwIDAgMTQuMDMgOGwuMjUuMDNjLjc2LjEgMS4xNC42NiAxLjI0IDEuMTZzLS4wMyAxLjE2LS43IDEuNTVhMyAzIDAgMCAxLTEuMDUuMzNsLTMuNjguMzVhNCA0IDAgMCAwLTEuNzEuNTVBMyAzIDAgMCAwIDYuOSAxNS4yYTMgMyAwIDAgMCAyLjYyIDIuNDNsLjI0LjA0YTEuNjYgMS42NiAwIDAgMSAxLjQ1IDEuNjR2Ljc4YTIuMDMgMi4wMyAwIDEgMCAxLjYuMDF2LS43OWEzLjI2IDMuMjYgMCAwIDAtMi44NS0zLjI0bC0uMjUtLjAzYy0uNzYtLjEtMS4xNC0uNjYtMS4yNC0xLjE1cy4wMy0xLjE3LjctMS41NWEzIDMgMCAwIDEgMS4wNS0uMzRsMy42OC0uMzVhNCA0IDAgMCAwIDEuNzEtLjU0IDMgMyAwIDAgMCAxLjQ3LTMuMjZ6bS0yLjY1IDQuNzEtLjQ0LjA2LTEuNTQuMTUgMS45MyAyLjEyYTMuNSAzLjUgMCAwIDEgLjkgMi4zNGgxLjYxYTUgNSAwIDAgMC0xLjMyLTMuNDJ6bS01LTMuMTEuNTQtLjA4IDEuNDMtLjE0LTEuOTQtMi4xMmEzLjUgMy41IDAgMCAxLS45LTIuMzRoLTEuNmMwIDEuMjcuNDYgMi40OCAxLjMyIDMuNDJ6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type RecoilLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Recoil, brand colour #3578E5. */
export function RecoilLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Recoil", style, ...props }: RecoilLogoProps) {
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

export default RecoilLogo;
