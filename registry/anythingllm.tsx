// AnythingLLM logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9Ii0wLjUxIC0wLjUgMjYuMSAxNi43NyI+PHRpdGxlPkFueXRoaW5nTExNPC90aXRsZT48cGF0aCBmaWxsPSIjMGYxNzJhIiBkPSJNMjUuMDggMi40djEwLjk3YTIuNCAyLjQgMCAwIDEtMi40IDIuNGgtNC4zMmMtLjcyIDAtMS40LS4zMy0xLjg2LS45bC0xLjg0LTIuMjdhLjc0Ljc0IDAgMCAxIDAtLjkzbC42Ni0uODVhLjc0Ljc0IDAgMCAxIDEuMTggMGwxLjc3IDIuMjNxLjEzLjE2LjM1LjE3aDMuMzJhLjYuNiAwIDAgMCAuNi0uNlYzLjE0YS42LjYgMCAwIDAtLjYtLjZoLTMuMzJhLjUuNSAwIDAgMC0uMzUuMTdsLTkuNyAxMi4xNWMtLjQ1LjU3LTEuMTMuOS0xLjg2LjlIMi4zOUEyLjQgMi40IDAgMCAxIDAgMTMuMzZWMi40QTIuNCAyLjQgMCAwIDEgMi40IDBoNC4zNGMuNzQgMCAxLjQyLjMzIDEuODguOTFsMS43NiAyLjI1Yy4yMi4yOC4yMS42NiAwIC45M2wtLjY3Ljg1YS43NC43NCAwIDAgMS0xLjE3IDBMNi43NyAyLjdhLjUuNSAwIDAgMC0uMzUtLjE3SDMuMTRhLjYuNiAwIDAgMC0uNi42djkuNDhjMCAuMzMuMjcuNi42LjZoMy4yOHEuMjEgMCAuMzUtLjE3TDE2LjQ3LjljLjQ1LS41NyAxLjEzLS45IDEuODYtLjloNC4zNmEyLjQgMi40IDAgMCAxIDIuMzkgMi40Ii8+PC9zdmc+Cg==";

export type AnythingllmLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** AnythingLLM, brand colour #0F172A. */
export function AnythingllmLogo({ size = 48, alt = "AnythingLLM", style, ...props }: AnythingllmLogoProps) {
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

export default AnythingllmLogo;
