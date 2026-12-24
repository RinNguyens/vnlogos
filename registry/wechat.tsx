// WeChat logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwN2MxNjAiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTguNyAyLjE5QzMuOSAyLjE5IDAgNS40OCAwIDkuNTNjMCAyLjIxIDEuMTcgNC4yIDMgNS41NWEuNi42IDAgMCAxIC4yMS42NmwtLjM5IDEuNDgtLjA0LjIyYzAgLjE2LjEzLjMuMjkuM2EuMy4zIDAgMCAwIC4xNi0uMDZsMS45LTEuMTFhMSAxIDAgMCAxIC43Mi0uMSAxMCAxMCAwIDAgMCAyLjg0LjRxLjQxLS4wMS44MS0uMDVhNS44NSA1Ljg1IDAgMCAxIDEuOTMtNi40NSA4LjMgOC4zIDAgMCAxIDUuODYtMS44M2MtLjU4LTMuNTktNC4yLTYuMzUtOC42LTYuMzVtLTIuOSAzLjhjLjY0IDAgMS4xNi41MyAxLjE2IDEuMThhMS4xNyAxLjE3IDAgMCAxLTEuMTYgMS4xOCAxLjE3IDEuMTcgMCAwIDEtMS4xNy0xLjE4YzAtLjY1LjUyLTEuMTggMS4xNy0xLjE4bTUuOCAwYy42NSAwIDEuMTcuNTMgMS4xNyAxLjE4YTEuMTcgMS4xNyAwIDAgMS0xLjE2IDEuMTggMS4xNyAxLjE3IDAgMCAxLTEuMTYtMS4xOGMwLS42NS41Mi0xLjE4IDEuMTYtMS4xOG01LjM0IDIuODdhOCA4IDAgMCAwLTUuMjggMS43OCA1LjUgNS41IDAgMCAwLTEuNzggNi4yMmMuOTQgMi40NiAzLjY2IDQuMjMgNi44OCA0LjIzcTEuMjUgMCAyLjM2LS4zM2EuNy43IDAgMCAxIC42LjA4bDEuNTkuOTMuMTQuMDRjLjEzIDAgLjI0LS4xLjI0LS4yNGwtLjA0LS4xOC0uMzMtMS4yMy0uMDItLjE2YS41LjUgMCAwIDEgLjItLjQgNS44IDUuOCAwIDAgMCAyLjUtNC42MmMwLTMuMjEtMi45My01Ljg0LTYuNjYtNi4wOXptLTIuNTMgMy4yN2MuNTMgMCAuOTcuNDQuOTcuOThhMSAxIDAgMCAxLS45Ny45OSAxIDEgMCAwIDEtLjk3LS45OWMwLS41NC40My0uOTguOTctLjk4bTQuODQgMGMuNTQgMCAuOTcuNDQuOTcuOThhMSAxIDAgMCAxLS45Ny45OSAxIDEgMCAwIDEtLjk3LS45OWMwLS41NC40NC0uOTguOTctLjk4Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzODMuMiIgaGVpZ2h0PSIzODMuMiIgdmlld0JveD0iMCAtMzYuNSAzODMuMiAzODMuMiI+PHBhdGggZmlsbD0iI2ZmZiIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMzQzLjQgMjc1LjFjMjQuMy0xNy42IDM5LjktNDMuNyAzOS45LTcyLjcgMC01My4xLTUxLjctOTYuMi0xMTUuNS05Ni4ycy0xMTUuNCA0My0xMTUuNCA5Ni4yYzAgNTMuMSA1MS43IDk2LjIgMTE1LjQgOTYuMnEyMC0uMSAzNy43LTUuM2ExMiAxMiAwIDAgMSAzLjQtLjVxMy4zIDAgNi4xIDEuOGwyNS4zIDE0LjZxMSAuNiAyLjIuN2E0IDQgMCAwIDAgMy45LTMuOXEtLjEtMS40LS43LTIuOGwtNS42LTIxLjhhOCA4IDAgMCAxIDMuMy02LjNtLTExNC04OGExNS40IDE1LjQgMCAxIDEgMC0zMC45IDE1LjQgMTUuNCAwIDAgMSAwIDMwLjhtNzYuOSAwYTE1LjQgMTUuNCAwIDEgMSAwLTMwLjggMTUuNCAxNS40IDAgMCAxIDAgMzAuOE0xMzguNSAwQzIwNy42IDAgMjY1IDQyLjIgMjc1LjMgOTcuM2wtNy41LS4yYy02OS44IDAtMTI2LjMgNDcuMi0xMjYuMyAxMDUuM2E4OSA4OSAwIDAgMCA0LjYgMjguMyAxNzAgMTcwIDAgMCAxLTUyLjgtNi4yIDE0IDE0IDAgMCAwLTQtLjZxLTQgMC03LjQgMi4ybC0zMC4zIDE3LjVxLTEuMy44LTIuNy44YTQuNiA0LjYgMCAwIDEtNC42LTQuNnEuMS0xLjcuNy0zLjRsNi4zLTIzLjJxLjQtMS41LjQtM2E5IDkgMCAwIDAtMy44LTcuNUMxOC43IDE4MS41IDAgMTUwLjIgMCAxMTUuNCAwIDUxLjcgNjIgMCAxMzguNSAwTTkyLjMgOTdhMTguNSAxOC41IDAgMSAwIDAtMzcgMTguNSAxOC41IDAgMCAwIDAgMzdtOTIuNCAwYTE4LjUgMTguNSAwIDEgMCAwLTM3IDE4LjUgMTguNSAwIDAgMCAwIDM3Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNOC43IDIuMTlDMy45IDIuMTkgMCA1LjQ4IDAgOS41M2MwIDIuMjEgMS4xNyA0LjIgMyA1LjU1YS42LjYgMCAwIDEgLjIxLjY2bC0uMzkgMS40OC0uMDQuMjJjMCAuMTYuMTMuMy4yOS4zYS4zLjMgMCAwIDAgLjE2LS4wNmwxLjktMS4xMWExIDEgMCAwIDEgLjcyLS4xIDEwIDEwIDAgMCAwIDIuODQuNHEuNDEtLjAxLjgxLS4wNWE1Ljg1IDUuODUgMCAwIDEgMS45My02LjQ1IDguMyA4LjMgMCAwIDEgNS44Ni0xLjgzYy0uNTgtMy41OS00LjItNi4zNS04LjYtNi4zNW0tMi45IDMuOGMuNjQgMCAxLjE2LjUzIDEuMTYgMS4xOGExLjE3IDEuMTcgMCAwIDEtMS4xNiAxLjE4IDEuMTcgMS4xNyAwIDAgMS0xLjE3LTEuMThjMC0uNjUuNTItMS4xOCAxLjE3LTEuMThtNS44IDBjLjY1IDAgMS4xNy41MyAxLjE3IDEuMThhMS4xNyAxLjE3IDAgMCAxLTEuMTYgMS4xOCAxLjE3IDEuMTcgMCAwIDEtMS4xNi0xLjE4YzAtLjY1LjUyLTEuMTggMS4xNi0xLjE4bTUuMzQgMi44N2E4IDggMCAwIDAtNS4yOCAxLjc4IDUuNSA1LjUgMCAwIDAtMS43OCA2LjIyYy45NCAyLjQ2IDMuNjYgNC4yMyA2Ljg4IDQuMjNxMS4yNSAwIDIuMzYtLjMzYS43LjcgMCAwIDEgLjYuMDhsMS41OS45My4xNC4wNGMuMTMgMCAuMjQtLjEuMjQtLjI0bC0uMDQtLjE4LS4zMy0xLjIzLS4wMi0uMTZhLjUuNSAwIDAgMSAuMi0uNCA1LjggNS44IDAgMCAwIDIuNS00LjYyYzAtMy4yMS0yLjkzLTUuODQtNi42Ni02LjA5em0tMi41MyAzLjI3Yy41MyAwIC45Ny40NC45Ny45OGExIDEgMCAwIDEtLjk3Ljk5IDEgMSAwIDAgMS0uOTctLjk5YzAtLjU0LjQzLS45OC45Ny0uOThtNC44NCAwYy41NCAwIC45Ny40NC45Ny45OGExIDEgMCAwIDEtLjk3Ljk5IDEgMSAwIDAgMS0uOTctLjk5YzAtLjU0LjQ0LS45OC45Ny0uOTgiLz48L3N2Zz4K\") center / contain no-repeat";

export type WechatLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** WeChat, brand colour #07C160. */
export function WechatLogo({ size = 48, variant = "icon", color = "currentColor", alt = "WeChat", style, ...props }: WechatLogoProps) {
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

export default WechatLogo;
