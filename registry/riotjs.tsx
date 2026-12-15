// Riot logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI0OCI+PHBhdGggZmlsbD0iI2VkMTg0NiIgZD0iTTAgMy44QzAgMS43IDEuNyAwIDMuOCAwaDE2OS45QzIxOS4xNiAwIDI1NiAzNi45NyAyNTYgODIuNTZ2MTQuNTVjMCAyLjEtMS43IDMuOC0zLjggMy44aC00Ny4yNmEzLjggMy44IDAgMCAxLTMuOC0zLjhWODIuNTZhMjcuNDcgMjcuNDcgMCAwIDAtMjcuNDMtMjcuNTJINTguNjZhMy44IDMuOCAwIDAgMC0zLjggMy44VjI0My45YTMuNiAzLjYgMCAwIDEtMy44IDMuNjZBNTQuOTcgNTQuOTcgMCAwIDEgMCAxOTIuNjV6bTEwNC4zNyAxMDYuMjlIMTkyYzM1LjM1IDAgNjQgMjguNzUgNjQgNjQuMjF2MTguMzVhNTQuOTYgNTQuOTYgMCAwIDEtNTEuMDYgNTQuOTEgMy42IDMuNiAwIDAgMS0zLjgtMy42N1YxNzQuM2MwLTUuMDYtNC4xLTkuMTctOS4xNC05LjE3aC0zNi41N2MtMjkuMDMgMC01Mi43OC0yMi42Mi01NC43My01MS4yNWEzLjYgMy42IDAgMCAxIDMuNjctMy44Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI0OCI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMCAzLjhDMCAxLjcgMS43IDAgMy44IDBoMTcwQzIxOS4xIDAgMjU2IDM3IDI1NiA4Mi42Vjk3YzAgMi4xLTEuNyAzLjgtMy44IDMuOGgtNDcuM2E0IDQgMCAwIDEtMy44LTMuOFY4Mi42QTI3LjUgMjcuNSAwIDAgMCAxNzMuNyA1NWgtMTE1YTQgNCAwIDAgMC0zLjggMy44djE4NWMwIDIuMi0xLjcgNC0zLjggMy44YTU1IDU1IDAgMCAxLTUxLjEtNTV6bTEwNC40IDEwNi4zSDE5MmMzNS4zIDAgNjQgMjguNyA2NCA2NC4ydjE4LjNhNTUgNTUgMCAwIDEtNTEgNTUgMy43IDMuNyAwIDAgMS0zLjktMy43di02OS42YzAtNS00LTkuMi05LjEtOS4yaC0zNi42YTU1IDU1IDAgMCAxLTU0LjctNTEuMiAzLjcgMy43IDAgMCAxIDMuNy0zLjgiLz48L3N2Zz4K\") center / contain no-repeat";

export type RiotjsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Riot, brand colour #ED1846. */
export function RiotjsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Riot", style, ...props }: RiotjsLogoProps) {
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

export default RiotjsLogo;
