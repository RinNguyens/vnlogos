// Stacks logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjEgMSAyNDguNSAyNDguNSI+PGRlZnM+PGNsaXBQYXRoIGlkPSJzdGFja3MtYyI+PGNpcmNsZSBjeD0iMTI1LjMiIGN5PSIxMjUuMyIgcj0iMTI0LjMiLz48L2NsaXBQYXRoPjwvZGVmcz48Y2lyY2xlIGN4PSIxMjUuMyIgY3k9IjEyNS4zIiByPSIxMjQuMyIgZmlsbD0iI2ZmNTUxMiIvPjxnIGNsaXAtcGF0aD0idXJsKCNzdGFja3MtYykiPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik04OC4xIDcyLjdjLTEuMS43LTEuNSAyLTEgMy4xbDE3LjMgMjZjMi42IDMuOCAyLjggNC4zIDEuNiA1LjVsLS43LjdoLTE1Yy0xNi41IDAtMTYuNCAwLTE3LjEgMS41LS40LjUtLjUgMS41LS41IDQuMyAwIDMuNy4zIDQuNyAxLjMgNS4yLjMuMiAxNi45LjMgNTEuMi4zaDUwLjdsLjctLjZjMS0uNyAxLjItMiAxLjEtNS42LS4xLTUuNSAxLjMtNS4xLTE3LjYtNS4xSDE0NWwtLjYtLjZjLTEuMy0xLjMtMS4yLTEuNiA1LTEwLjcgMTMuMi0xOS41IDE0LjEtMjEgMTQuMS0yMS45IDAtMi4xLTEtMi41LTYuMS0yLjVhMTYgMTYgMCAwIDAtNC43LjNjLS45LjQtMi4zIDIuNC0xNy40IDI0LjktMy42IDUuMy02LjcgOS44LTcuMSAxMC0xIC44LTQgMS01LjUuMy0xLjItLjUtMS41LTEtMTIuNC0xNy4zYTQwNiA0MDYgMCAwIDAtMTItMTcuNmwtLjgtLjdoLTQuM2MtMy44IDAtNC40LjEtNS4xLjVtLTE0LjUgNTkuMS0uOC45djcuOWwuOC44LjkuOGgxNS4xYzE2IDAgMTYuMyAwIDE2LjggMS4yLjQgMS4zLjEgMS45LTQuNiA4LjgtMTYuNSAyNC42LTE1LjggMjMuNC0xNC4yIDI1bC45LjhIOTNjNC41IDAgNC43IDAgNS4zLS42LjMtLjMgNC4xLTUuOCA4LjQtMTIuMyAxNy0yNS40IDE0LjgtMjIuNiAxOC41LTIyLjZoMi41bDEgMWMuNS40IDQgNS41IDcuOCAxMS4xYTM2MyAzNjMgMCAwIDAgMTUuNyAyM2MuNC4zIDEuNC40IDUuMS40aDQuN2wuNy0uN2MxLjYtMS43IDEuNC0yLTE2LjYtMjguNS0yLjQtMy42LTIuNy00LjMtMi4yLTUuMy43LTEuMi43LTEuMiAxNi44LTEuMiAxNi43IDAgMTUuOSAwIDE2LjYtMS43LjUtMS4yLjUtNi44IDAtOC0uNy0xLjcgMy42LTEuNi01Mi40LTEuNkg3NC41eiIvPjwvZz48L3N2Zz4K";

export type StacksLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Stacks, brand colour #FF5512. */
export function StacksLogo({ size = 48, alt = "Stacks", style, ...props }: StacksLogoProps) {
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

export default StacksLogo;
