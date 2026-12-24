// GeeksforGeeks logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0xLjIgLTEuMjEgNjEuNDcgMzEuOTYiPjx0aXRsZT5HZWVrc2ZvckdlZWtzPC90aXRsZT48cGF0aCBmaWxsPSIjMmY4ZDQ2IiBkPSJNNTkuMDMgMTMuNjNoLTI0LjRhOS43NSA5Ljc1IDAgMCAxIDE3LjEzLTUuMTVsMy41NS0zLjU3YTE0Ljc3IDE0Ljc3IDAgMCAwLTI1LjczIDguNzJoLS4wOEExNC43NyAxNC43NyAwIDAgMCAzLjc3IDQuOWwzLjU1IDMuNTdhOS43NSA5Ljc1IDAgMCAxIDE3LjEzIDUuMTVILjA1UTAgMTQuMTkgMCAxNC43N2ExNC43NyAxNC43NyAwIDAgMCAyOS4xNSAzLjM4aC43OGExNC43NyAxNC43NyAwIDAgMCAyOS4xNS0zLjM4cTAtLjU4LS4wNS0xLjE0TTE0Ljc3IDI0LjUyYTkuNzUgOS43NSAwIDAgMS05LjE1LTYuMzloMTguM2E5Ljc1IDkuNzUgMCAwIDEtOS4xNSA2LjM5bTI5LjU0IDBhOS43NSA5Ljc1IDAgMCAxLTkuMTUtNi4zOWgxOC4zYTkuNzUgOS43NSAwIDAgMS05LjE1IDYuMzkiLz48L3N2Zz4K";

export type GeeksforgeeksLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** GeeksforGeeks, brand colour #2F8D46. */
export function GeeksforgeeksLogo({ size = 48, alt = "GeeksforGeeks", style, ...props }: GeeksforgeeksLogoProps) {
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

export default GeeksforgeeksLogo;
