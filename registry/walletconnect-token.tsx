// WalletConnect Token logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAuMyAwLjMgMjQ5LjggMjQ5LjgiPjxkZWZzPjxjbGlwUGF0aCBpZD0id2FsbGV0Y29ubmVjdC10b2tlbi1jIj48Y2lyY2xlIGN4PSIxMjUuMSIgY3k9IjEyNS4xIiByPSIxMjQuOSIvPjwvY2xpcFBhdGg+PC9kZWZzPjxjaXJjbGUgY3g9IjEyNS4xIiBjeT0iMTI1LjEiIHI9IjEyNC45IiBmaWxsPSIjMDk4OGYwIi8+PGcgY2xpcC1wYXRoPSJ1cmwoI3dhbGxldGNvbm5lY3QtdG9rZW4tYykiPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xMTguOSA2NS40YTg3IDg3IDAgMCAwLTU0LjkgMjhjMCAuMyAxNiAxNi4zIDE2LjMgMTYuMy4yIDAgMS41LTEgMy0yLjUgMjcuMy0yNC44IDU1LjktMjQuOCA4Mi45IDAgMS41IDEuNCAyLjggMi41IDMgMi41czE2LjMtMTYgMTYuMy0xNi40YzAtLjctOS40LTguNy0xNC41LTEyLjRBODUgODUgMCAwIDAgMTM1LjMgNjZhMTE1IDExNSAwIDAgMC0xNi40LS42bS04MC4xIDUzYy00LjQgNC4zLTggOC4xLTggOC4yIDAgLjIgMTIuNCAxMi43IDI3LjYgMjcuOUw4NiAxODIuMWwxOS40LTE5LjMgMTkuMy0xOS40IDE5LjQgMTkuMyAxOS40IDE5LjQgMjcuNi0yNy42YzE1LjItMTUuMiAyNy43LTI3LjcgMjcuNy0yNy45IDAtLjMtMTYuMS0xNi4zLTE2LjQtMTYuM3MtOSA4LjctMTkuNiAxOS4zbC0xOS4zIDE5LjMtMTkuNC0xOS40LTE5LjMtMTkuNC0xOS4yIDE5LjJBNzIyIDcyMiAwIDAgMSA4NiAxNDguNWMtLjIgMC05LTguNi0xOS41LTE5LjFsLTE5LjQtMTkuMnoiLz48L2c+PC9zdmc+Cg==";

export type WalletconnectTokenLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** WalletConnect Token, brand colour #0988F0. */
export function WalletconnectTokenLogo({ size = 48, alt = "WalletConnect Token", style, ...props }: WalletconnectTokenLogoProps) {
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

export default WalletconnectTokenLogo;
