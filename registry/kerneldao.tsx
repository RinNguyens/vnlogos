// KernelDAO logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48Y2xpcFBhdGggaWQ9Imtlcm5lbGRhby1jIj48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIvPjwvY2xpcFBhdGg+PC9kZWZzPjxjaXJjbGUgY3g9IjEyNSIgY3k9IjEyNSIgcj0iMTI1IiBmaWxsPSIjYjM1MDMwIi8+PGcgY2xpcC1wYXRoPSJ1cmwoI2tlcm5lbGRhby1jKSI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTk0LjggNzAuNmMtLjQuNC0uNCAxMSAwIDExLjRzNjAgLjQgNjAuNCAwYy4yLS4zLjMtMS45LjMtNS43IDAtNCAwLTUuNS0uMy01LjctLjQtLjUtNjAtLjUtNjAuNCAwTTcwLjQgOTQuOWMtLjQuNC0uNCAyLjktLjIgMzAuMiAwIDE5IC4yIDI5LjkuNCAzMCAuMy41IDExIC41IDExLjQuMXMuNC02MCAwLTYwLjRhNDUgNDUgMCAwIDAtMTEuNi4xbTQ4LjggMGMtLjQuNC0uNSAxLjMtLjUgNnMwIDUuNi0uNCA1LjdjLS4yIDAtMi43LjItNS42LjItMy45IDAtNS40IDAtNS43LjMtLjQuNC0uNCAxMSAwIDExLjRzMTEuMy40IDExLjcgMHEuMy0uMi4zLTUuOWMwLTQuOCAwLTUuNi40LTUuNy4yIDAgMy0uMiA2LjEtLjJoNS44djUuOGMwIDQgMCA1LjcuMyA2IC40LjQgMTEgLjQgMTEuMyAwIC41LS41LjUtMTEgMC0xMS41YTIyIDIyIDAgMCAwLTYtLjJoLTUuN1YxMDFjMC01LjMgMC01LjgtLjQtNi4yLS43LS43LTExLS42LTExLjYgMG00OC45LS4xYy0uNS40LS41IDYwIDAgNjAuNHMxMSAuNCAxMS4zIDBjLjUtLjQuNS02MCAwLTYwLjRhMjAgMjAgMCAwIDAtNS43LS4zIDIwIDIwIDAgMCAwLTUuNi4zbS02MSAzNi44Yy0uNS40LS41IDExIDAgMTEuMy4yLjMgMS44LjMgNS42LjMgMi45IDAgNS40LjEgNS42LjIuNC4xLjUuOS41IDUuNyAwIDUgMCA1LjYuNCA2IC43LjcgMTEgLjYgMTEuNiAwcy43LTExIC4xLTExLjVjLS4yLS4zLTEuOC0uMy01LjctLjMtMyAwLTUuNi0uMS01LjgtLjItLjQtLjEtLjQtLjktLjQtNS43IDAtNCAwLTUuNi0uMy01LjgtLjQtLjUtMTEuMi0uNS0xMS43IDBtMjQuNSAwYy0uNS41LS41IDExLjMgMCAxMS41LjguMyAxMSAuMiAxMS4zLS4yLjUtLjQuNS0xMSAwLTExLjMtLjQtLjUtMTEtLjUtMTEuMyAwTTk0LjggMTY4Yy0uNC40LS40IDExIDAgMTEuMy40LjUgNjAgLjUgNjAuNCAwIC4yLS4yLjMtMS44LjMtNS43IDAtMy44IDAtNS40LS4zLTUuNi0uNC0uNS02MC0uNS02MC40IDAiLz48L2c+PC9zdmc+Cg==";

export type KerneldaoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** KernelDAO, brand colour #B35030. */
export function KerneldaoLogo({ size = 48, alt = "KernelDAO", style, ...props }: KerneldaoLogoProps) {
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

export default KerneldaoLogo;
