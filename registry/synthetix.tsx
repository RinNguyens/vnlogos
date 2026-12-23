// Synthetix logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9InN5bnRoZXRpeC1nMCIgeDE9IjAiIHgyPSIwIiB5MT0iNCIgeTI9IjI0NS41IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMDgwMjFmIi8+PHN0b3Agb2Zmc2V0PSIuMiIgc3RvcC1jb2xvcj0iIzBiMDMyYSIvPjxzdG9wIG9mZnNldD0iLjQiIHN0b3AtY29sb3I9IiMwZTAzMzYiLz48c3RvcCBvZmZzZXQ9Ii42IiBzdG9wLWNvbG9yPSIjMTEwNDQyIi8+PHN0b3Agb2Zmc2V0PSIuOCIgc3RvcC1jb2xvcj0iIzE0MDU0ZSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzE4MDU1YSIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxjaXJjbGUgY3g9IjEyNSIgY3k9IjEyNSIgcj0iMTI1IiBmaWxsPSJ1cmwoI3N5bnRoZXRpeC1nMCkiLz48cGF0aCBmaWxsPSIjMDBkMWZmIiBkPSJNODMuNSA5NGE1IDUgMCAwIDAtNC4yLTJINDUuN2wtLjgtLjMtLjItLjZWNjguNGwuMi0uNnEuMi0uMy44LS4zaDM1LjVhMzAgMzAgMCAwIDEgMjMuMyAxMWw4LjYgMTAuNi0xNi44IDIwLjV6bTYyLjEtMTUuNkEzMCAzMCAwIDAgMSAxNjkgNjcuNWgzNS40cS41IDAgLjcuMy4zLjEuMi42djIyLjdxMCAuNC0uMi42LS4yLjMtLjcuM2gtMzMuNnEtMi41IDAtNC4yIDJsLTI0LjggMzAgMjUgMzAuNGE1IDUgMCAwIDAgNCAxLjhoMzMuNnEuNSAwIC43LjMuMy4zLjIuOFYxODBxMCAuNC0uMi43dC0uNy4zSDE2OXEtMTMuNiAwLTIzLjItMTFMMTI1IDE0NC43bC0yMC42IDI1LjFBMzAgMzAgMCAwIDEgODEgMTgxSDQ1LjdxLS41IDAtLjctLjItLjMtLjMtLjItLjh2LTIyLjdsLjItLjZxLjItLjMuNy0uM2gzMy42cTIuNCAwIDQuMi0xLjlsMjQuMy0yOS43eiIvPjwvc3ZnPgo=";

export type SynthetixLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Synthetix, brand colour #14054E. */
export function SynthetixLogo({ size = 48, alt = "Synthetix", style, ...props }: SynthetixLogoProps) {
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

export default SynthetixLogo;
