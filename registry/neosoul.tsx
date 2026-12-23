// NeoSoul logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9Im5lb3NvdWwtZzAiIHgxPSI2Ni40IiB4Mj0iMTY1LjEiIHkxPSI3OS4xIiB5Mj0iMTk2LjgiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNmZjhjMmUiLz48c3RvcCBvZmZzZXQ9Ii4yIiBzdG9wLWNvbG9yPSIjZmU4NDI1Ii8+PHN0b3Agb2Zmc2V0PSIuNCIgc3RvcC1jb2xvcj0iI2ZhNjEwYSIvPjxzdG9wIG9mZnNldD0iLjYiIHN0b3AtY29sb3I9IiNmOTRmMDAiLz48c3RvcCBvZmZzZXQ9Ii44IiBzdG9wLWNvbG9yPSIjZmQ2MjAxIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZmY2ZTAwIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZD0iTTAgMGgyNTB2MjUwSDB6Ii8+PHBhdGggZmlsbD0idXJsKCNuZW9zb3VsLWcwKSIgZD0iTTUzLjggOTAuN2MtMTIuMiAzLjYtMjYuNCAyMC41LTI3LjYgMzIuOC0uNiA1LjcuNSA5LjUgMy43IDEyLjYgOCA4IDIyIDMuMiA0My41LTE1LjMgMy0yLjYgMy4zLTMgMy4zLTMuNWEzMiAzMiAwIDAgMC01LjItNi4zYy0uMiAwLTEuNyAxLjEtMy4zIDIuNS05IDcuNy0xNSAxMi0yMC44IDE0LjlxLTkuNSA0LjgtMTEuOS41Yy0uNy0xLjQtLjYtNSAuMi03LjQgMy4xLTkgMTIuOC0xOS43IDIwLjItMjIuMiAxLjgtLjcgMi41LS43IDQuNiAwIDUgMS40IDEwLjIgNiAxOC40IDE2LjVhMTIwIDEyMCAwIDAgMCAxNy44IDIwLjUgMzEgMzEgMCAwIDAgMzQgMS41IDIyIDIyIDAgMCAwIDUuNi00LjZjLjYtMSAuNi0xLTMuMS0zLjgtMy0yLjQtMy0yLjQtNC43LS43YTIyIDIyIDAgMCAxLTIyLjUgMi44Yy01LTIuMy03LjYtNS0xOC42LTE5LjJBNzYgNzYgMCAwIDAgNzAgOTRhMjAgMjAgMCAwIDAtMTYuMi0zLjNNOTYgOTguMmMtNS45LjgtMTMuMSAzLjYtMTMuMSA1LjEgMCAuNSA0LjQgNiA1IDYuM3EuNC4yIDIuMi0uN2ExOSAxOSAwIDAgMSAxNi0uM2M4LjYgMy41IDE1LjMgOC4xIDMzLjMgMjMuMiA2LjkgNS43IDE3IDEzLjMgMjAuNiAxNS42IDE1LjcgOS43IDQwLjMgMTUuMSA1MS45IDExLjNhMTkgMTkgMCAwIDAgMTAuNi05LjJsMS0yLjEuMS0zLjhjLjEtNC40LS4yLTUuNy0yLTkuMmE1NyA1NyAwIDAgMC0yMi4xLTIwIDYzIDYzIDAgMCAwLTQ4LjMtNS41Yy01LjYgMS44LTEzIDYuOC0xMi40IDguNC4xLjMgNS4xIDQuMSA2LjMgNC44bDItMS4yYzcuMy01LjkgMjEuNC03LjUgMzQuNy00LjJhNjEgNjEgMCAwIDEgMjMgMTJjMTEuMyA5IDEzLjMgMTcuMSA1LjMgMjEuMi02LjggMy41LTI1LjUgMC00MC4zLTcuM2ExNDIgMTQyIDAgMCAxLTI3LjctMjBjLTE1LjgtMTMuNS0yNS43LTIwLTM0LjktMjNBMzIgMzIgMCAwIDAgOTYgOTguMiIvPjwvc3ZnPgo=";

export type NeosoulLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** NeoSoul, brand colour #000000. */
export function NeosoulLogo({ size = 48, alt = "NeoSoul", style, ...props }: NeosoulLogoProps) {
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

export default NeosoulLogo;
