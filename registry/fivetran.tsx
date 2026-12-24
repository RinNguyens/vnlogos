// Fivetran logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9Ii0yLjMgLTIuMyAxMTguOSAzNi40Ij48dGl0bGU+Rml2ZXRyYW48L3RpdGxlPjxnIGZpbGw9IiMzMDZiZWEiIGNsaXAtcGF0aD0idXJsKCNmaXZldHJhbi1hKSI+PHBhdGggZD0iTTQyIDh2M2gtOHYzLjJoNy40djNIMzR2Ni4yaC0zLjhWOHptMi41IDBoMy4zdjIuNmgtMy4zem0wIDRoMy4zdjExLjRoLTMuM3ptNC45IDBINTNjMS40IDUgMS42IDYuMSAyIDguMy40LTIuNi41LTIuOCAxLjItNS41bC43LTIuOGgzLjRsLTMuNyAxMS40aC0zLjV6bTIzLjIgOC41LTEuNCAxLjdhNiA2IDAgMCAxLTQuMyAxLjZjLTMuNCAwLTUuOC0yLjItNS44LTUuOSAwLTIuNyAxLjQtNi4zIDUuOS02LjNxMi4zIDAgNC4xIDEuN2MxLjUgMS42IDEuNiAzLjggMS42IDVoLTguMWMwIDEuNS44IDMgMi42IDNzMi41LTEuMyAyLjktMi4xem0tMy40LTQuMnEwLTEtLjYtMS43VDY3IDE0dC0xLjcuOGEzIDMgMCAwIDAtLjcgMS41em02LjMtNy42aDMuM3YzLjVoMi4zdjIuMWgtMi4zdjUuMWMwIC43IDAgMS40LjkgMS40aDEuMnYyLjVsLTEuOC4yYy0xLjEgMC0yLjQgMC0zLjEtMS4xcS0uNi0xLS41LTIuNnYtNS41aC0xLjd2LTJoMS43em0xMS4xIDQuNWMuOC0uNyAxLjYtMS4yIDMuMy0xLjN2M2wtMSAuMWMtMS43LjMtMi4yLjUtMi4yIDJ2Ni40aC0zLjNWMTJoMy4yem01LjEgMnEwLTEuNiAxLjItMi41IDEuNi0xLjEgMy43LTFjMS40IDAgNC44LjMgNC44IDMuM3Y2LjZjMCAxLjIuMSAxLjQuNCAxLjhoLTMuM3YtMWMtMSAuNi0xLjggMS4zLTMuNSAxLjMtMi42IDAtMy44LTEuOS0zLjgtMy41IDAtMS44IDEuNS0yLjkgMi40LTMuMyAxLS40IDMuMS0uNyA0LjUtMXYtLjZjMC0uNSAwLTEuNC0xLjMtMS40LTEuNSAwLTEuNy45LTEuNyAxLjN6bTQuMyAzLjVjLS42LjItMS41LjUtMS41IDEuNHEuMSAxLjEgMS4zIDEuMUw5NyAyMXExLjMtMS4xIDEuMS0zem0xMS41LTUuN3EuNS0uNiAxLjItLjkgMS0uNCAyLS40dDIgLjRxMS44IDEgMS42IDMuNXY3LjhoLTMuNFYxN2wtLjEtMS43cS0uNS0xLTEuNS0xYy0xLjggMC0xLjggMS41LTEuOCAzdjYuMWgtMy4zVjEyaDMuM3ptLTkxLjcgMi45SDE5YS41LjUgMCAwIDAgLjQtLjdMMTQgLjNxMC0uMy0uNC0uM2gtMy4ybC0uNC42IDUuNCAxNXEuMi4zLjUuM20tLjcgMTUuOWgzLjJhLjUuNSAwIDAgMCAuNC0uN0w3LjUuM3EwLS4zLS40LS4zSDMuOWwtLjQuNiAxMS4zIDMwLjlxMCAuMi40LjNtLTYuMiAwaDNhLjUuNSAwIDAgMCAuNS0uN0w3IDE2LjFsLS41LS4ySDMuNGwtLjQuNiA1LjUgMTVxMCAuMi40LjNNMTYuMi42bDIuNSA3cS4yLjMuNS4zaDMuMmwuNC0uNi0yLjYtN3EwLS4zLS40LS4zaC0zLjJ6TTMgMzEuOGgzLjJhLjUuNSAwIDAgMCAuNS0uN2wtMi42LTdxLS4xLS4zLS41LS4zSC41YS41LjUgMCAwIDAtLjUuNmwyLjYgN3EuMS4zLjQuNCIvPjwvZz48ZGVmcz48Y2xpcFBhdGggaWQ9ImZpdmV0cmFuLWEiPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0wIDBoMTE0LjN2MzJIMHoiLz48L2NsaXBQYXRoPjwvZGVmcz48L3N2Zz4K";

export type FivetranLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Fivetran, brand colour #306BEA. */
export function FivetranLogo({ size = 48, alt = "Fivetran", style, ...props }: FivetranLogoProps) {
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

export default FivetranLogo;
