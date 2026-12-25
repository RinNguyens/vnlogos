// Burp Suite logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0wLjkxIC0wLjkxIDQ2LjgyIDQ2LjgyIj48dGl0bGU+QnVycCBTdWl0ZTwvdGl0bGU+PHJlY3Qgd2lkdGg9IjQ1IiBoZWlnaHQ9IjQ1IiBmaWxsPSIjMDAwMDIzIi8+PHBhdGggZD0iTTI1LjA4LDM1LjQ3Yy0yLjA1LDEuOTktMy40Nyw0LjIxLTQuODksMy40OC0uMjYtLjEzLS43Mi0uNi0uNTItMS4wN2w0LjI0LTkuODRoLTMuMTljLS42NywwLTEuMzItLjE0LTEuNTYtLjY4LS4yMS0uNDctLjE1LTEuMTMuMjItMS42NGwzLjM5LTQuNjZjLTQuMTMtLjQ3LTEwLjkuOTQtMTEuNy0uMDMtLjI0LS4yOS0uNDItMS4xNCwwLTEuNTQsNC41Mi00LjMyLDguNzUtOC43NCwxMi45Ny0xMy4zMy4zNy0uNCwxLjMtLjIyLDEuNTksMCwuMzMuMjUuNTEuODYuMjYsMS40My0xLjQ5LDMuNDMtMy4wOCw2LjY1LTQuNDUsMTAuMzIsMS41Ny45NSwzLjg3LS4xNyw0Ljg1LjguMzIuMzEuNTEsMS4xLjE2LDEuNTlsLTMuNTMsNS4wMWMxLjQzLS4xNiwyLjQyLjQ3LDMuNS42LDIuOTIuMzUsNi42MS0xLjczLDcuNTYtLjU0LjMzLjQxLjMyLDEuMTktLjE2LDEuNjZsLTguNzQsOC40NlpNMTkuNTgsMTYuNTNjLjQ2LTEuMjEsMS4yNC0yLjAxLDEuMTUtMy40OWwtNS41NSw1LjU4YzIuMDguMTUsMy43LjE2LDUuNjQtLjIyLS40NS0uNC0uOTMtLjQxLTEuMTEtLjY0LS4yNC0uMjktLjI3LS43NC0uMTItMS4yNFpNMjkuNzUsMjcuNzZjLTEuMjktLjE2LTIuMzItLjEzLTMuNDguMDItLjU4LDEuODQtMS42OSwzLjI2LTEuODIsNS4xNWw1LjMtNS4xN1oiIGZpbGw9IiNmNjMiLz48L3N2Zz4=";

export type BurpSuiteLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Burp Suite, brand colour #000023. */
export function BurpSuiteLogo({ size = 48, alt = "Burp Suite", style, ...props }: BurpSuiteLogoProps) {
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

export default BurpSuiteLogo;
