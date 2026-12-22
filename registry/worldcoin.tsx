// Worldcoin logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjE0MiA2NiA3MCA2OCI+PHBhdGggZmlsbD0iIzJkMmMyYyIgZD0iTTE3NyAxMzBhMjkgMjkgMCAwIDEtMTUuMDMtNC4wNCAzMCAzMCAwIDAgMS0xMC45My0xMC45M0EyOSAyOSAwIDAgMSAxNDcgMTAwYTI5IDI5IDAgMCAxIDQuMDQtMTUuMDMgMzAgMzAgMCAwIDEgMTAuOTMtMTAuOTNBMjkgMjkgMCAwIDEgMTc3IDcwYTI5IDI5IDAgMCAxIDE1LjAzIDQuMDRBMzAgMzAgMCAwIDEgMjA3IDEwMGEyOSAyOSAwIDAgMS00LjA0IDE1LjAzIDMwIDMwIDAgMCAxLTEwLjkzIDEwLjkzQTI5LjMgMjkuMyAwIDAgMSAxNzcgMTMwbS0yNy40Ni0yNi44OFY5N2g1NC45OHY2LjEyek0xNzcgMTIzLjc1cTYuNDQgMCAxMS44MS0zLjE5dDguNS04LjYxYTIzLjUgMjMuNSAwIDAgMCAzLjEyLTExLjk0IDIzLjYgMjMuNiAwIDAgMC0xMS42Mi0yMC41NkEyMi43IDIyLjcgMCAwIDAgMTc3IDc2LjI3cS02LjQ0IDAtMTEuODEgMy4xOGEyMy41IDIzLjUgMCAwIDAtOC41IDguNjIgMjMuNSAyMy41IDAgMCAwLTMuMTIgMTEuOTQgMjMuNiAyMy42IDAgMCAwIDExLjYyIDIwLjU1IDIyLjcgMjIuNyAwIDAgMCAxMS44MSAzLjJtLTE2LTIzLjN2LS43OHEtLjAxLTQuNjIgMi4yLTguMzZhMTUuNyAxNS43IDAgMCAxIDYuMjItNS45IDE5IDE5IDAgMCAxIDkuMTQtMi4xNGgyMC4xbDIuODcgNmgtMjIuNzFxLTUuMDcgMC04LjE3IDIuOTJhMTAgMTAgMCAwIDAtMy4xIDcuNDh2Ljc5YTkuOCA5LjggMCAwIDAgMy4xIDcuNTJxMy4wOSAyLjg5IDguMTcgMi44OWgyMi43bC0yLjg1IDUuOTloLTIwLjExcS01LjE0IDAtOS4xNC0yLjE0YTE1LjcgMTUuNyAwIDAgMS04LjQzLTE0LjI1eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjE0MiA2NiA3MCA2OCI+PHBhdGggZmlsbD0iI2Y5ZjlmOCIgZD0iTTE3NyAxMzBjLTUuNDIzIDAtMTAuNDM3LTEuMzQzLTE1LjAzMy00LjAzOC00LjU5Ny0yLjY4Ni04LjI0My02LjMzMi0xMC45MjktMTAuOTI5LTIuNjk1LTQuNjA1LTQuMDM4LTkuNjEtNC4wMzgtMTUuMDMzczEuMzQzLTEwLjQzNyA0LjAzOC0xNS4wMzNjMi42ODYtNC41OTcgNi4zMzItOC4yNDMgMTAuOTI5LTEwLjkzQzE2Ni41NjMgNzEuMzQ0IDE3MS41NzcgNzAgMTc3IDcwczEwLjQzNyAxLjM0MyAxNS4wMzMgNC4wMzhjNC41OTcgMi42OTUgOC4yNDMgNi4zMzIgMTAuOTI5IDEwLjkyOUMyMDUuNjQ4IDg5LjU2MyAyMDcgOTQuNTc3IDIwNyAxMDBzLTEuMzQzIDEwLjQzNy00LjAzOCAxNS4wMzNjLTIuNjg2IDQuNTk3LTYuMzMyIDguMjQzLTEwLjkyOSAxMC45MjktNC41OTYgMi42ODYtOS42MSA0LjAzOC0xNS4wMzMgNC4wMzhtLTI3LjQ2NC0yNi44OHYtNi4xMTVoNTQuOTg2djYuMTE1ek0xNzcgMTIzLjc1MWM0LjI5NiAwIDguMjM0LTEuMDU5IDExLjgxMy0zLjE4NiAzLjU3OS0yLjEyOCA2LjQwNy00Ljk5OCA4LjQ5My04LjYxOHMzLjEyLTcuNjAxIDMuMTItMTEuOTM5LTEuMDQzLTguMzE3LTMuMTItMTEuOTM4Yy0yLjA4Ni0zLjYyLTQuOTE0LTYuNDk5LTguNDkzLTguNjE4cS01LjM2OS0zLjE4OS0xMS44MTMtMy4xODctNi40NDQtLjAwMi0xMS44MTMgMy4xODdjLTMuNTc5IDIuMTI3LTYuNDA3IDQuOTk3LTguNDkzIDguNjE4LTIuMDg2IDMuNjItMy4xMiA3LjYtMy4xMiAxMS45MzhzMS4wNDMgOC4zMTggMy4xMiAxMS45MzljMi4wODYgMy42MiA0LjkxNCA2LjQ5OCA4LjQ5MyA4LjYxOCAzLjU3OSAyLjEyNyA3LjUxNyAzLjE4NiAxMS44MTMgMy4xODZtLTE2LjAwOS0yMy4zdi0uNzg1YzAtMy4wNzguNzM0LTUuODY1IDIuMjEtOC4zNTkgMS40NzctMi40OTQgMy41NDYtNC40NTUgNi4yMTYtNS44OSAyLjY2OS0xLjQzNSA1LjcxNC0yLjE0NCA5LjE0My0yLjE0NGgyMC4xMDZsMi44NjEgNS45OWgtMjIuNzA4Yy0zLjM4NyAwLTYuMTA3Ljk3Ni04LjE2OCAyLjkyOC0yLjA2IDEuOTUzLTMuMDk1IDQuNDQ3LTMuMDk1IDcuNDg0di43ODRjMCAzLjA3OCAxLjAzNSA1LjU4OSAzLjA5NSA3LjUxN3M0Ljc4MSAyLjg5NCA4LjE2OCAyLjg5NGgyMi43MDhsLTIuODYxIDUuOTlIMTc4LjU2cS01LjE0Mi0uMDAyLTkuMTQzLTIuMTQ0Yy0yLjY3LTEuNDM1LTQuNzM5LTMuMzk1LTYuMjE2LTUuODktMS40NzYtMi40OTQtMi4yMS01LjI4LTIuMjEtOC4zNTl6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjE0MiA2NiA3MCA2OCI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTc3IDEzMGEyOSAyOSAwIDAgMS0xNS4wMy00LjA0IDMwIDMwIDAgMCAxLTEwLjkzLTEwLjkzQTI5IDI5IDAgMCAxIDE0NyAxMDBhMjkgMjkgMCAwIDEgNC4wNC0xNS4wMyAzMCAzMCAwIDAgMSAxMC45My0xMC45M0EyOSAyOSAwIDAgMSAxNzcgNzBhMjkgMjkgMCAwIDEgMTUuMDMgNC4wNEEzMCAzMCAwIDAgMSAyMDcgMTAwYTI5IDI5IDAgMCAxLTQuMDQgMTUuMDMgMzAgMzAgMCAwIDEtMTAuOTMgMTAuOTNBMjkuMyAyOS4zIDAgMCAxIDE3NyAxMzBtLTI3LjQ2LTI2Ljg4Vjk3aDU0Ljk4djYuMTJ6TTE3NyAxMjMuNzVxNi40NCAwIDExLjgxLTMuMTl0OC41LTguNjFhMjMuNSAyMy41IDAgMCAwIDMuMTItMTEuOTQgMjMuNiAyMy42IDAgMCAwLTExLjYyLTIwLjU2QTIyLjcgMjIuNyAwIDAgMCAxNzcgNzYuMjdxLTYuNDQgMC0xMS44MSAzLjE4YTIzLjUgMjMuNSAwIDAgMC04LjUgOC42MiAyMy41IDIzLjUgMCAwIDAtMy4xMiAxMS45NCAyMy42IDIzLjYgMCAwIDAgMTEuNjIgMjAuNTUgMjIuNyAyMi43IDAgMCAwIDExLjgxIDMuMm0tMTYtMjMuM3YtLjc4cS0uMDEtNC42MiAyLjItOC4zNmExNS43IDE1LjcgMCAwIDEgNi4yMi01LjkgMTkgMTkgMCAwIDEgOS4xNC0yLjE0aDIwLjFsMi44NyA2aC0yMi43MXEtNS4wNyAwLTguMTcgMi45MmExMCAxMCAwIDAgMC0zLjEgNy40OHYuNzlhOS44IDkuOCAwIDAgMCAzLjEgNy41MnEzLjA5IDIuODkgOC4xNyAyLjg5aDIyLjdsLTIuODUgNS45OWgtMjAuMTFxLTUuMTQgMC05LjE0LTIuMTRhMTUuNyAxNS43IDAgMCAxLTguNDMtMTQuMjV6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type WorldcoinLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Worldcoin, brand colour #2D2C2C. */
export function WorldcoinLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Worldcoin", style, ...props }: WorldcoinLogoProps) {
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

export default WorldcoinLogo;
