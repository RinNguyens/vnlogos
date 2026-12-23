// FOLKS logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImZvbGtzLWcwIiB4MT0iNDIuNiIgeDI9IjIyNy40IiB5MT0iMzUuNyIgeTI9IjE5MC44IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMzY2OWJhIi8+PHN0b3Agb2Zmc2V0PSIuMiIgc3RvcC1jb2xvcj0iIzMzNjRiNCIvPjxzdG9wIG9mZnNldD0iLjQiIHN0b3AtY29sb3I9IiMzMTYwYWQiLz48c3RvcCBvZmZzZXQ9Ii42IiBzdG9wLWNvbG9yPSIjMmQ1YmE0Ii8+PHN0b3Agb2Zmc2V0PSIuOCIgc3RvcC1jb2xvcj0iIzJhNTU5YiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzI3NTA5MiIvPjwvbGluZWFyR3JhZGllbnQ+PGNsaXBQYXRoIGlkPSJmb2xrcy1jIj48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIvPjwvY2xpcFBhdGg+PC9kZWZzPjxjaXJjbGUgY3g9IjEyNSIgY3k9IjEyNSIgcj0iMTI1IiBmaWxsPSJ1cmwoI2ZvbGtzLWcwKSIvPjxnIGNsaXAtcGF0aD0idXJsKCNmb2xrcy1jKSI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTk1IDY4LjQgODIgODYuNWwtMjEuNSAyOS45Yy01IDctOC43IDEyLjUtOC43IDEyLjhzMS44IDQuNyA0LjEgOS44bDQuOSAxMC43YzEgMi4yIDEuMiAyLjIgNC0xLjhsMTAtMTMuNWExMSAxMSAwIDAgMSAyLTIuM3EuNS0uMiA4LjMuN2MxLjMgMCA0IC40IDYuMi42bDYgLjYgOC44LjljOSAuOCAxMS4zIDEgMjAuOSAyLjFsNC42LjUgMTEuOCAxLjMgMTAuNyAxLjFxMyAuMiAyLjIgMS40bC0xMS40IDE1LjljLS42LjctMS44LjctNS44LjJsLTUtLjYtMTUtMS44LTYuMy0uOC02LjMtLjctNS4xLS42LTQuNC0uNWMtMS4zLS4yLTEuNC0uMi0yIC41LTEgMS0xNC41IDIwLjMtMTQuNyAyMC44LS4yLjkuMS45IDExIDJsOS4yLjggMTMuOSAxLjQgMy44LjMgMTIuOCAxLjMgNi40LjYgNi4zLjdjMS40IDAgMy44LjMgNS40LjRsNCAuNXExLjIuMSAxLjctLjVjLjQtLjMgNC41LTYgOS4xLTEyLjRsMjEuMi0yOS42IDEyLjktMTguMWMuMi0uNS0uMi0xLjQtMi4yLTZsLTUtMTFjLTItNC40LTIuNS01LjUtMy01LjVxLS4zLS4xLTMgMy41bC02LjcgOS4zYTYzIDYzIDAgMCAxLTQuOSA2LjFjLS41LjMtMi40LjItNi43LS4ybC02LS43LTYuMS0uNi01LjItLjUtNS0uNS00LjctLjUtMTcuMS0xLjctNC43LS41Yy0zLjctLjUtMTUuMy0xLjctMTguOC0ybC00LS41cS0xLjYtLjItMS42LS42Yy0uMS0uNiAxMS42LTE3IDEyLjQtMTcuMS41LS4xIDMgLjEgOS44IDFsOC41LjkgNS4zLjYgNi4yLjggOS44IDEuMSA1LjMuNmMxLjguMiAzLjQuNCAzLjcuMy41LS4yIDE1LjMtMjEgMTUuMS0yMS42IDAtLjYtLjctLjctOC43LTEuNGwtOS4yLS45LTYuNC0uNi02LjMtLjctMzAuNC0zYy0xLjQgMC00LjMtLjQtNi41LS42bC01LjItLjVxLTEuMi0uMi0xLjYuMyIvPjwvZz48L3N2Zz4K";

export type FolksLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** FOLKS, brand colour #2C59A2. */
export function FolksLogo({ size = 48, alt = "FOLKS", style, ...props }: FolksLogoProps) {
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

export default FolksLogo;
