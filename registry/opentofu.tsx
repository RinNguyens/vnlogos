// OpenTofu logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmRhMTgiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTEwLjE4NCAyMy4yNS4wMDItLjAxLS4wMzMtLjAxNy04LjM4OC00LjYxMWExLjY4IDEuNjggMCAwIDEtLjg3My0xLjQ3NVY2Ljg2NGMwLS42MTQuMzM1LTEuMTguODczLTEuNDc2bDkuNDI0LTUuMThhMS42OSAxLjY5IDAgMCAxIDEuNjIyIDBsOC4zMSA0LjU2OC4wMjIuMDEyLjAwNi4wMDItLjAwNC0uMDAxIDEuMDkuNTk5Yy41MzguMjk2Ljg3My44NjIuODczIDEuNDc2djEwLjI3M2MwIC42MTQtLjMzNSAxLjE3OS0uODczIDEuNDc1bC04LjM4OCA0LjYxMS0uMDMuMDE2LTEuMDA2LjU1M2ExLjY5IDEuNjkgMCAwIDEtMS42MjIgMGwtMS4wMDMtLjU1MnptLjYwMy0xLjE1OC0uMDA1LS4wMDEuMDEyLjAwNmEuMzg4LjM4OCAwIDAgMCAuNTU4LS4zMzhsLjAwMS05LjE0N2EuMzkuMzkgMCAwIDAtLjIwMi0uMzRMMi43NjMgNy42NjFhLjM5LjM5IDAgMCAwLS41NzYuMzQxdjkuMTM1YzAgLjE0MS4wNzcuMjcyLjIwMS4zNGw4LjM5NCA0LjYxM3ptLTEuOTgzLTUuMTI5LS4wMDUuMDAzLTEuOTU5LTEuMDMxLS4wMDMtLjAwNC4wMDEtLjAxYy4wMjMtLjMwNS4xNTMtLjUyNS4zNDYtLjYzMi4xOTQtLjEwNy40NS0uMTAxLjcyLjA0MS4yNzIuMTQzLjUwOC4zOTcuNjcxLjY5MXMuMjUyLjYyOC4yMjkuOTM1ek01LjcxIDE1LjE3N2wtLjAwNS4wMDItMS45Ni0xLjAzMS0uMDAyLS4wMDQuMDAxLS4wMWMuMDIyLS4zMDQuMTUyLS41MjQuMzQ2LS42MzJzLjQ0OS0uMTAxLjcyLjA0Mi41MDguMzk2LjY3MS42OWMuMTYyLjI5NC4yNTIuNjI4LjIyOS45MzV6bTE0Ljk4MS04Ljk5OS0uMDAzLS4wMThhLjM4LjM4IDAgMCAwLS4xOTEtLjI1bC04LjMxLTQuNTY3YS4zOS4zOSAwIDAgMC0uMzc0IDBMMy41MDMgNS45MWEuMzkuMzkgMCAwIDAtLjE5My40MjNsLjAwOS4wMDctLjAwOS0uMDA3Yy4wMjIuMS4wODMuMTk0LjE4My4yNTNsOC4zMiA0LjU3MmEuMzkuMzkgMCAwIDAgLjM3NCAwbDguMzIxLTQuNTczYS4zODUuMzg1IDAgMCAwIC4xODMtLjQwN00zLjMxOSA2LjM0bC0uMDA1LS4wMDYtLjAwNC0uMDAzem0tLjQ2Ny0xLjU2LS4wMDMuMDAyLjAwNS4wMDZ6bS4wMDcuMDA3LS4wMDMuMDAxaC0uMDAyeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMTAuMTg0IDIzLjI1LjAwMi0uMDEtLjAzMy0uMDE3LTguMzg4LTQuNjExYTEuNjggMS42OCAwIDAgMS0uODczLTEuNDc1VjYuODY0YzAtLjYxNC4zMzUtMS4xOC44NzMtMS40NzZsOS40MjQtNS4xOGExLjY5IDEuNjkgMCAwIDEgMS42MjIgMGw4LjMxIDQuNTY4LjAyMi4wMTIuMDA2LjAwMi0uMDA0LS4wMDEgMS4wOS41OTljLjUzOC4yOTYuODczLjg2Mi44NzMgMS40NzZ2MTAuMjczYzAgLjYxNC0uMzM1IDEuMTc5LS44NzMgMS40NzVsLTguMzg4IDQuNjExLS4wMy4wMTYtMS4wMDYuNTUzYTEuNjkgMS42OSAwIDAgMS0xLjYyMiAwbC0xLjAwMy0uNTUyem0uNjAzLTEuMTU4LS4wMDUtLjAwMS4wMTIuMDA2YS4zODguMzg4IDAgMCAwIC41NTgtLjMzOGwuMDAxLTkuMTQ3YS4zOS4zOSAwIDAgMC0uMjAyLS4zNEwyLjc2MyA3LjY2MWEuMzkuMzkgMCAwIDAtLjU3Ni4zNDF2OS4xMzVjMCAuMTQxLjA3Ny4yNzIuMjAxLjM0bDguMzk0IDQuNjEzem0tMS45ODMtNS4xMjktLjAwNS4wMDMtMS45NTktMS4wMzEtLjAwMy0uMDA0LjAwMS0uMDFjLjAyMy0uMzA1LjE1My0uNTI1LjM0Ni0uNjMyLjE5NC0uMTA3LjQ1LS4xMDEuNzIuMDQxLjI3Mi4xNDMuNTA4LjM5Ny42NzEuNjkxcy4yNTIuNjI4LjIyOS45MzV6TTUuNzEgMTUuMTc3bC0uMDA1LjAwMi0xLjk2LTEuMDMxLS4wMDItLjAwNC4wMDEtLjAxYy4wMjItLjMwNC4xNTItLjUyNC4zNDYtLjYzMnMuNDQ5LS4xMDEuNzIuMDQyLjUwOC4zOTYuNjcxLjY5Yy4xNjIuMjk0LjI1Mi42MjguMjI5LjkzNXptMTQuOTgxLTguOTk5LS4wMDMtLjAxOGEuMzguMzggMCAwIDAtLjE5MS0uMjVsLTguMzEtNC41NjdhLjM5LjM5IDAgMCAwLS4zNzQgMEwzLjUwMyA1LjkxYS4zOS4zOSAwIDAgMC0uMTkzLjQyM2wuMDA5LjAwNy0uMDA5LS4wMDdjLjAyMi4xLjA4My4xOTQuMTgzLjI1M2w4LjMyIDQuNTcyYS4zOS4zOSAwIDAgMCAuMzc0IDBsOC4zMjEtNC41NzNhLjM4NS4zODUgMCAwIDAgLjE4My0uNDA3TTMuMzE5IDYuMzRsLS4wMDUtLjAwNi0uMDA0LS4wMDN6bS0uNDY3LTEuNTYtLjAwMy4wMDIuMDA1LjAwNnptLjAwNy4wMDctLjAwMy4wMDFoLS4wMDJ6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type OpentofuLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** OpenTofu, brand colour #FFDA18. */
export function OpentofuLogo({ size = 48, variant = "icon", color = "currentColor", alt = "OpenTofu", style, ...props }: OpentofuLogoProps) {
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

export default OpentofuLogo;
