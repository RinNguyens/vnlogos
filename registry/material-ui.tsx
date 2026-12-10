// Material UI logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyMiI+PHRpdGxlPk1hdGVyaWFsIFVJPC90aXRsZT48cGF0aCBmaWxsPSIjMDA3ZmZmIiBkPSJNMjE1Ljc3MSAxNTEuMTA3YTcuMTEgNy4xMSAwIDAgMCAzLjU3LTYuMTQ0bC4xMjgtNDEuMTUzYTcuMTEgNy4xMSAwIDAgMSAzLjU3LTYuMTQ1bDIyLjMwOC0xMi44MTRBNy4xMSA3LjExIDAgMCAxIDI1NiA5MS4wMTZ2NzQuODE4YTcuMTEgNy4xMSAwIDAgMS0zLjU3IDYuMTY2bC04NC4xOSA0OC4zNTdhNy4xMSA3LjExIDAgMCAxLTcuMDcuMDA3bC02Ni4wNy0zNy43OWE3LjExIDcuMTEgMCAwIDEtMy41ODUtNi4xNzJ2LTM3LjcyNmMwLS4wNDIuMDUtLjA3LjA5My0uMDUuMDM1LjAyMi4wODUgMCAuMDg1LS4wNXYtLjA0MmMwLS4wMjguMDE0LS4wNTcuMDQzLS4wNzFsNTQuNDE2LTMxLjI2MWMuMDUtLjAyOS4wMjgtLjEwNy0uMDI5LS4xMDdhLjA1Ny4wNTcgMCAwIDEtLjA1Ny0uMDU3bC4xMDctMzYuOTg2YTcuMTExIDcuMTExIDAgMCAwLTEwLjY2Ny02LjE4N0w5NS4wNjQgODcuMTdhNy4xMSA3LjExIDAgMCAxLTcuMDk3IDBsLTQwLjU3LTIzLjM2YTcuMTEgNy4xMSAwIDAgMC0xMC42NiA2LjE1OHY2Ni44NDZhNy4xMSA3LjExIDAgMCAxLTEwLjYzOCA2LjE4TDMuNTg0IDEzMC4xMkE3LjExIDcuMTEgMCAwIDEgMCAxMjMuOTM1TC4yIDcuMDk1QTcuMTEgNy4xMSAwIDAgMSAxMC44NTEuOTQ2TDg3Ljk3NCA0NS4yNGE3LjExIDcuMTEgMCAwIDAgNy4wODMgMGw3Ny4xLTQ0LjI5NmE3LjExIDcuMTEgMCAwIDEgMTAuNjUzIDYuMTcydjExNi44NjdhNy4xMSA3LjExIDAgMCAxLTMuNTYyIDYuMTY2bC00MC4zNzggMjMuMjU0YTcuMTExIDcuMTExIDAgMCAwIC4wMjggMTIuMzM4bDIyLjI3MyAxMi42OGE3LjExIDcuMTEgMCAwIDAgNy4wNjEtLjAxNXptNC42NzItMTA0LjgzNWE3LjExMSA3LjExMSAwIDAgMCAxMC43NjcgNi4wOTRsMjEuMzM0LTEyLjhBNy4xMSA3LjExIDAgMCAwIDI1NiAzMy40NzJWNy4zODdBNy4xMTEgNy4xMTEgMCAwIDAgMjQ1LjIzMyAxLjNMMjIzLjkgMTQuMWE3LjExIDcuMTEgMCAwIDAtMy40NTcgNi4wOTV2MjYuMDg0eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjAuMjI5IDE1Ljc5M2EuNy43IDAgMCAwIC4yNDQtLjI0My43LjcgMCAwIDAgLjA5LS4zMzNsLjAxMi0zLjg1OGEuNy43IDAgMCAxIC4wOS0uMzMzLjcuNyAwIDAgMSAuMjQ1LS4yNDNMMjMgOS41OGEuNy43IDAgMCAxIC4zMzMtLjA4OC43LjcgMCAwIDEgLjMzMy4wOS43LjcgMCAwIDEgLjI0NC4yNDMuNy43IDAgMCAxIC4wODkuMzMzdjcuMDE0YS42Ny42NyAwIDAgMS0uMzM1LjU3OGwtNy44OTMgNC41MzRhLjY3LjY3IDAgMCAxLS42NjIgMGwtNi4xOTQtMy41NDJhLjY3LjY3IDAgMCAxLS4yNDYtLjI0NC42Ny42NyAwIDAgMS0uMDktLjMzNXYtMy41MzdxLjAwMS0uMDA3LjAwOC0uMDA0LjAxLjAwMy4wMDgtLjAwNXYtLjAwNHEwLS4wMDQuMDA0LS4wMDdsNS4xMDItMi45M2MuMDA0LS4wMDMuMDAyLS4wMS0uMDAzLS4wMWwtLjAwNC0uMDAyLS4wMDEtLjAwNC4wMS0zLjQ2N2EuNjcuNjcgMCAwIDAtLjMzMy0uNTguNjcuNjcgMCAwIDAtLjY2NyAwTDguOTEyIDkuNzk5YS42Ny42NyAwIDAgMS0uNjY1IDBsLTMuODA0LTIuMTlhLjY2Ny42NjcgMCAwIDAtLjk5OS41Nzd2Ni4yNjdhLjY3LjY3IDAgMCAxLS4zMzIuNTc3LjcuNyAwIDAgMS0uMzMyLjA5LjcuNyAwIDAgMS0uMzMzLS4wODhMLjMzNiAxMy44MjVhLjY3LjY3IDAgMCAxLS4yNDYtLjI0NC42Ny42NyAwIDAgMS0uMDktLjMzNkwuMDE5IDIuMjkyYS42NjcuNjY3IDAgMCAxIC45OTgtLjU3N2w3LjIzIDQuMTUzYS42Ny42NyAwIDAgMCAuNjY1IDBsNy4yMjgtNC4xNTNhLjcuNyAwIDAgMSAuMzMzLS4wODguNy43IDAgMCAxIC4zMzMuMDkuNy43IDAgMCAxIC4yNDQuMjQ0LjcuNyAwIDAgMSAuMDg4LjMzM1YxMy4yNWMwIC4xMTctLjAzLjIzMi0uMDg5LjMzNGEuNjcuNjcgMCAwIDEtLjI0NS4yNDRsLTMuNzg1IDIuMThhLjY3LjY3IDAgMCAwLS4yNDUuMjQ1LjY3LjY3IDAgMCAwLS4wODkuMzM0LjY3LjY3IDAgMCAwIC4wOS4zMzQuNjcuNjcgMCAwIDAgLjI0Ny4yNDRsMi4wODggMS4xODlhLjcuNyAwIDAgMCAuMzMuMDg3LjcuNyAwIDAgMCAuMzMyLS4wODl6bS40MzgtOS44MjhhLjY3LjY3IDAgMCAwIC4wOS4zMzUuNjcuNjcgMCAwIDAgLjI0OC4yNDQuNjcuNjcgMCAwIDAgLjY3LS4wMDhsMi4wMDEtMS4yYS43LjcgMCAwIDAgLjIzNy0uMjQzLjcuNyAwIDAgMCAuMDg3LS4zMjlWMi4zMmEuNjcuNjcgMCAwIDAtLjA5MS0uMzM1LjY3LjY3IDAgMCAwLS41ODQtLjMzLjY3LjY3IDAgMCAwLS4zMzQuMDk0bC0yIDEuMmEuNy43IDAgMCAwLS4yMzguMjQzLjcuNyAwIDAgMC0uMDg2LjMyOXoiLz48L3N2Zz4K\") center / contain no-repeat";

export type MaterialUiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Material UI, brand colour #007FFF. */
export function MaterialUiLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Material UI", style, ...props }: MaterialUiLogoProps) {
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

export default MaterialUiLogo;
