// Sonic logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48Y2xpcFBhdGggaWQ9InNvbmljLWMiPjxjaXJjbGUgY3g9IjEyNSIgY3k9IjEyNSIgcj0iMTI1Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI1IiByPSIxMjUiIGZpbGw9IiMxNDE0MTYiLz48ZyBjbGlwLXBhdGg9InVybCgjc29uaWMtYykiPjxwYXRoIGZpbGw9IiNmNWY1ZjUiIGQ9Ik0xMTYuOSAxNi4zYTYwIDYwIDAgMCAwLTEwIDEuMmMtNi40LjktMjAuOCA1LTIyLjUgNi41LS45LjctLjUgMS40IDMuMyA1LjdhMjU2IDI1NiAwIDAgMCAxNDEuOSA4Mi4yYzIuNi42IDMuMi42IDMuOC40bC43LS4zLS4yLTIuMmMtLjItMi4yLS4yLTIuNC0xLjItNy4zYTEwNyAxMDcgMCAwIDAtNi0xOSAxMTAgMTEwIDAgMCAwLTEwOS45LTY3LjJNNjMuNCAzNUE2MSA2MSAwIDAgMCA1MCA0NmMwIDEuNiAxMi43IDEyLjIgMjIuOCAxOUEyNDAgMjQwIDAgMCAwIDExMyA4Ni4zbDMgMS4zYzUuMSAyLjEgNy44IDMuMSAyMC45IDcuNyAzLjIgMS4xIDMuOCAxLjIgNC4yLjguNi0uNi4zLS44LTQuNS0zLjlhMjYyIDI2MiAwIDAgMS00OS4yLTM5QTI2MiAyNjIgMCAwIDEgNzEgMzUuNGMtMy4zLTMuOC0zLTMuNy03LjctLjVtLTI2IDI0LjhBMTA5IDEwOSAwIDAgMCAxNiAxMTIuMWMtLjQgMy42LS4zIDQuMi42IDQuN3MxMzAgLjMgMTMwLjMtLjJxLjUtLjktMS42LTEuNWEzNzEgMzcxIDAgMCAxLTMwLTEwbC0zLjItMS4zLTIuNi0xLjFBMzE5IDMxOSAwIDAgMSA3OSA4OC4xYTE5OCAxOTggMCAwIDEtMzYuNS0yNmMtMy44LTMuNS00LjEtMy42LTUuMy0yLjRtLTIwLjYgNzMuOGMtLjkuNS0xIDEtLjYgNC43YTExMCAxMTAgMCAwIDAgMjEuNCA1Mi40YzEgMSAxLjUuOCA0LjYtMi4xYTIyMSAyMjEgMCAwIDEgNjAuOC0zOC4yIDM1NCAzNTQgMCAwIDEgNDAuOC0xNC43YzMtLjggMy43LTEuMiAzLTItLjItLjMtNi4yLS4zLTY1LS4zcS02NC41IDAtNjUgLjJtMjE0LjggNC4zLTMuNyAxYTIzMCAyMzAgMCAwIDAtNDMuNCAxMy4xIDI1OSAyNTkgMCAwIDAtODguOCA2MEExMDEgMTAxIDAgMCAwIDg0IDIyNS4zYzAgMS4yIDEgMS43IDcuOCAzLjggMjQuMiA3LjYgNTEuNSA2LjcgNzQtMi41bDMuNC0xLjVhMTA5IDEwOSAwIDAgMCA2My43LTc4LjNxMS42LTguMy43LTguOGMtLjUtLjItMS45LS4zLTIuMS0uMm0tOTMuMSAxNi42LTIyIDgtMy42IDEuNWMtMTguNyA4LTM2LjkgMTguMi00OS43IDI4LjJhNzQgNzQgMCAwIDAtMTMuMSAxMiA2OSA2OSAwIDAgMCAxNy44IDEzLjdjLjcgMCAxLS40IDQuNi00LjZhMjc1IDI3NSAwIDAgMSA2NS42LTU2LjFxMy43LTIuNCAzLjYtMi43LS4xLTEtMy4yIDAiLz48L2c+PC9zdmc+Cg==";

export type SonicLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Sonic, brand colour #141416. */
export function SonicLogo({ size = 48, alt = "Sonic", style, ...props }: SonicLogoProps) {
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

export default SonicLogo;
