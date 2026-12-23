// UMA logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48Y2xpcFBhdGggaWQ9InVtYS1jIj48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIvPjwvY2xpcFBhdGg+PC9kZWZzPjxjaXJjbGUgY3g9IjEyNSIgY3k9IjEyNSIgcj0iMTI1IiBmaWxsPSIjZmY0YTRhIi8+PGcgY2xpcC1wYXRoPSJ1cmwoI3VtYS1jKSI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTIzLjggOTkuNGMtMiAxLTEuOC0uOC0xLjcgMjUuMXYyMy4xbC42LjljMS40IDEuOC0uNiAxLjggMzAuMyAxLjggMzAgMCAyOC40IDAgMjkuOC0xLjUgMS4yLTEuMyAxLjItMSAxLjItMjQuNyAwLTI0LjYgMC0yMy4yLTEuNi0yNC40LS42LS41LTEtLjYtNS41LS43LTUuNiAwLTYuMS4xLTcuMSAybC0uNiAxLjF2MzIuM3EwIC40LS41LjhjLS41LjYtLjguNi0xNS44LjZIMzcuNmwtLjYtLjYtLjUtLjZ2LTE2LjhsLS4xLTE2LjctLjYtLjdDMzQuNiA5OSAzNCA5OSAyOS4yIDk5Yy0zLjcgMC00LjcgMC01LjQuNG0xNDUuMi4ycS0xIC42LTEuNyAxLjdsLS43IDFWMTI1YzAgMjIuMyAwIDIyLjcuNSAyMy41IDEgMS42IDEuNyAxLjggNi44IDEuOHM1LjktLjIgNi44LTEuNWMuNC0uNi40LTEuOC42LTE3LjJWMTE1bC44LS43LjctLjdoMTQuNWMxNS44LS4xIDE1LjgtLjEgMTYuNCAxLjMuMi40LjMgNS4xLjMgMTYuNHYxNS44bC42IDEuMmMuOSAxLjggMS41IDIgNi45IDIgNS4yIDAgNi0uMiA2LjgtMS44LjQtLjguNC0yIC40LTIzLjh2LTIyLjlsLS44LS45Yy0xLjUtMiAuNy0xLjktMzAuMy0xLjloLTI3LjV6bS03My43LjZhNCA0IDAgMCAwLTEuNSAxLjVsLS41IDEuMXY0NmwuOS44LjguOGg1LjFjNC40LjEgNS4zIDAgNi0uMyAxLjctLjggMS43LS42IDEuNy0xMi44IDAtMTAuNyAwLTExIC41LTExLjQuNi0uNi40LS43IDYuNyAzLjIgOS43IDYgOC43IDUuNSAxMC40IDUuNSAxLjQgMCAxLjYgMCA1LjUtMi40bDEwLTYuM2MuOC0uNS45LS41IDEuMyAwcy42LjguNiAxMS4yYzAgMTQuMy0uNiAxMy4zIDcuMiAxMy40IDUuMiAwIDUuNyAwIDYuOC0xLjFsLjYtLjd2LTIzbC4xLTIzLS42LTFxLTEuMS0yLTMuNy0xLjljLTEuNS4xLS40LS41LTE2IDEwLTkuMiA2LjMtMTEgNy41LTExLjggNy41cy0yLjctMS4zLTEzLjktOC45bC0xMi4yLTguMmE1IDUgMCAwIDAtNCAwbTk3LjMgMjMuNS0xLjEgMS0uNi42VjEzNmwuOC44LjguOCA1IC4xYzcuNS4xIDcuNS4xIDcuNS03IDAtNy4yIDAtNy4yLTcuMi03LjItMi42IDAtNC45LjEtNS4yLjMiLz48L2c+PC9zdmc+Cg==";

export type UmaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** UMA, brand colour #FF4A4A. */
export function UmaLogo({ size = 48, alt = "UMA", style, ...props }: UmaLogoProps) {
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

export default UmaLogo;
