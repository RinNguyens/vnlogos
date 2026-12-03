// KDE logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iIzFkOTlmMyIgZD0iTTI1NiAwdjI1NkgwVjB6Ii8+PHBhdGggZmlsbD0iI2ZjZmNmYyIgZD0ibTE0My4wMjUgMzIuMzA5LTMxLjg4IDMuMDUydjEzMS4yN2wzMS41NDMtNC43NDh2LTU1Ljk2OGw0Mi40IDYyLjA3NiAzMy4yMzktMTAuNTE4LTQzLjQxNi01OS42OTggNDMuNzU2LTU2LjMwOC0zMy45MTctNy43OTgtNDIuMDYxIDU2LjMwNXpNNzAuNzYyIDY0LjI5OGMtLjM2LjAzNy0uNzA4LjE5Ni0uOTc4LjQ2N2wtMTIuNTEyIDEyLjUxYTEuNjIgMS42MiAwIDAgMC0uMjM4IDEuOTg1bDE0LjY1IDI0LjEyN2E2Mi42IDYyLjYgMCAwIDAtNi4xNyAxNC4wNDZsLTI2Ljg5MyA1LjU5M2ExLjYyIDEuNjIgMCAwIDAtMS4yODggMS41ODZ2MTcuNjkzYzAgLjc0OC41MTIgMS4zOTYgMS4yMzMgMS41N2wyNi4xMDMgNi4zOGE2Mi41IDYyLjUgMCAwIDAgNi40IDE2LjIyM2wtMTUuMTA5IDIzLjA0YTEuNjIgMS42MiAwIDAgMCAuMjExIDIuMDM0bDEyLjUwOCAxMi41MWExLjYzIDEuNjMgMCAwIDAgMS45ODkuMjQybDIzLjY3Ni0xNC4zOGE2Mi42IDYyLjYgMCAwIDAgMTQuOTY3IDYuMjI4bDUuNTI0IDI2LjU2Yy4xNTYuNzUzLjgyIDEuMjg4IDEuNTg0IDEuMjg4aDE3LjY5NGMuNzQ0IDAgMS4zOTMtLjUwOCAxLjU3LTEuMjM4bDYuNTA3LTI2LjYxNWE2Mi40IDYyLjQgMCAwIDAgMTUuMzk3LTYuNDc4bDIzLjMzMiAxNS4yOThjLjY0MS40MjMgMS40OS4zMzggMi4wMzQtLjIwNmwxMi41MTItMTIuNTFjLjUzLS41MjkuNjI1LTEuMzQ3LjIzNi0xLjk4NGwtOC41MTgtMTQuMDM3LTIuNzU1Ljg3MWEuOTUuOTUgMCAwIDEtMS4wNzctLjM3M2wtMTIuNDQ5LTE4LjIyMmMtOC4zODcgMTYuNDE2LTI1LjQ1MiAyNy42Ni00NS4xNTggMjcuNjYtMjcuOTk4IDAtNTAuNjk2LTIyLjY5OC01MC42OTYtNTAuNjk3IDAtMjAuNTk3IDEyLjI4NS0zOC4zMSAyOS45MjEtNDYuMjQ2Vjc2LjE0NGE2Mi41IDYyLjUgMCAwIDAtOS4yNiA0LjA4MnEtLjAwMS0uMDAzLS4wMTMtLjAxNUw3MS44MTYgNjQuNTVhMS42MiAxLjYyIDAgMCAwLTEuMDU1LS4yNTd6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTMuODgxIDAgOS44OS4zODJ2MTYuNDM1bDMuOTQ5LS41OTRWOS4yMTZsNS4zMDggNy43NzIgNC4xNjItMS4zMTctNS40MzYtNy40NzUgNS40NzktNy4wNUwxOS4xMDUuMTcgMTMuODQgNy4yMnpNNC44MzQgNC4wMDVhLjIuMiAwIDAgMC0uMTIzLjA1OUwzLjE0NSA1LjYzYS4yLjIgMCAwIDAtLjAzLjI0OEw0Ljk0OSA4LjlhNy44IDcuOCAwIDAgMC0uNzcyIDEuNzU5bC0zLjM2Ny43YS4yLjIgMCAwIDAtLjE2Mi4xOTl2Mi4yMTVjMCAuMDkzLjA2NC4xNzQuMTU1LjE5NmwzLjI2OC44YTcuOCA3LjggMCAwIDAgLjgwMSAyLjAzTDIuOTggMTkuNjgzYS4yLjIgMCAwIDAgLjAyNy4yNTRsMS41NjYgMS41NjdhLjIwNC4yMDQgMCAwIDAgLjI0OS4wM2wyLjk2NC0xLjhjLjU4Mi4zMzYgMS4yMS42IDEuODc0Ljc4bC42OTIgMy4zMjVjLjAyLjA5NC4xMDIuMTYxLjE5OC4xNjFoMi4yMTVhLjIuMiAwIDAgMCAuMTk3LS4xNTVsLjgxNS0zLjMzMmE3LjggNy44IDAgMCAwIDEuOTI3LS44MTFsMi45MjIgMS45MTVjLjA4LjA1My4xODYuMDQyLjI1NC0uMDI2bDEuNTY3LTEuNTY2YS4yLjIgMCAwIDAgLjAzLS4yNDhsLTEuMDY3LTEuNzU4LS4zNDUuMTFhLjEyLjEyIDAgMCAxLS4xMzUtLjA0N0wxNy4zNzEgMTUuOGE2LjM0NyA2LjM0NyAwIDEgMS04LjI1NS04LjY3NFY1LjQ4OGMtLjQwMS4xNC0uNzkuMzEtMS4xNTkuNTExbC0uMDAxLS4wMDItMi45OS0xLjk2YS4yLjIgMCAwIDAtLjEzMi0uMDMzWiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type KdeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** KDE, brand colour #1D99F3. */
export function KdeLogo({ size = 48, variant = "icon", color = "currentColor", alt = "KDE", style, ...props }: KdeLogoProps) {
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

export default KdeLogo;
