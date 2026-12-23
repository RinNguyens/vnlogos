// DeXe logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImRleGUtYyI+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI1IiByPSIxMjUiLz48L2NsaXBQYXRoPjwvZGVmcz48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIvPjxnIGNsaXAtcGF0aD0idXJsKCNkZXhlLWMpIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNNTAuOSA1NC41Yy0uNC42LjIgMS41IDIuMyAzLjVsMzguNCAzNy41YTM3MCAzNzAgMCAwIDAgMjIgMjAuOWM1LjkgMy44IDE0LjYgNCAyMS42LjQgMi44LTEuNSA2LTQuNCAxOC41LTE2LjZsNDUuNS00NC44cS4yLTEuMi0xLjQtLjlsLTIuNy41LTQgLjdhMTkxIDE5MSAwIDAgMS0xMi43IDIuNSAxMjUgMTI1IDAgMCAxLTExLjQgMi4zbC00IC44Yy00IC41LTMuOC4zLTEzIDkuNGE0MDIgNDAyIDAgMCAxLTIyLjYgMjEuNCA3IDcgMCAwIDEtNS0uMWMtMS0uNS0xMC45LTEwLTIzLjItMjIuMS02LjctNi43LTcuNS03LjQtOC44LTcuOWwtMS44LS41YTI5OSAyOTkgMCAwIDEtMjAuNi00TDU1IDU1bC0yLjEtLjRjLTEuNy0uNC0xLjctLjQtMiAwbS0zNC45IDY1cS0uMi4zLS4xLjdjMCAuMiA3LjUgNS4zIDE2LjQgMTEuMmwxNi4zIDEwLjkgMjEuMi4xYzI0LjIuMiAyMi4yIDAgMjQuMyAyLjIgMS42IDEuOSAxLjUuMiAxLjcgMjMuMnYyMWwuOCAxLjEgMi4yIDIuOSAxMC41IDEyLjQgMy4xIDMuNyAzLjIgMy44YzIuMiAyLjcgMi41IDIuOSAzLjIgMi4zLjUtLjQuNS0xLjIuNS0zNy45IDAtNDAuNCAwLTQwLjktMS4zLTQ0LjItMi41LTYuNy05LjItMTItMTYuMy0xMy4zLTIuNy0uNC00LjUtLjUtNDQtLjVhNjAwIDYwMCAwIDAgMC00MS43LjRtMTMyLjktLjJjLTUgLjctOCAyLjEtMTEuNCA1LjZhMjIgMjIgMCAwIDAtNS40IDcuOGMtMS41IDQuMS0xLjQgMS43LTEuNSA0M3YzOC41Yy41IDIgMS40IDEuMiA3LjUtNi4ybDcuNS04LjcgMy43LTQuM2EzMiAzMiAwIDAgMCA0LjQtNS42bC42LTF2LTIwLjNjMC0yMi44LS4yLTIxLjYgMS44LTIzLjYgMi4yLTIuMi44LTIuMSAyNC40LTIuMWgyMC43bDgtNS4zYzI1LjktMTcgMjUuNC0xNi43IDI0LjYtMTcuNS0uMy0uMy04My0uNS04NS0uMyIvPjwvZz48L3N2Zz4K";

export type DexeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** DeXe, brand colour #000000. */
export function DexeLogo({ size = 48, alt = "DeXe", style, ...props }: DexeLogoProps) {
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

export default DexeLogo;
