// AWS S3 logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkFXUyBTaW1wbGUgU3RvcmFnZSBTZXJ2aWNlIChTMyk8L3RpdGxlPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYXdzLXMzLWEiIHgxPSIwJSIgeDI9IjEwMCUiIHkxPSIxMDAlIiB5Mj0iMCUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiMxYjY2MGYiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiM2Y2FlM2UiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBmaWxsPSJ1cmwoI2F3cy1zMy1hKSIgZD0iTTAgMGgyNTZ2MjU2SDB6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0ibTE5NC43IDEzNy4zIDEuMi04LjdjMTEuMyA2LjggMTEuNSA5LjYgMTEuNSA5LjdzLTIgMS42LTEyLjctMW0tNi4yLTEuOGE1MDcgNTA3IDAgMCAxLTU4LTIzLjZ2LS4yYTcuNyA3LjcgMCAxIDAtNy42IDcuN3EyLjggMCA0LjktMS44YzEzIDYuMiA0MCAxOC41IDU5LjcgMjQuM2wtNy44IDU1di41YzAgNC45LTIxLjUgMTMuOC01Ni41IDEzLjgtMzUuNSAwLTU3LjEtOS01Ny4xLTEzLjh2LS40TDQ5LjYgNzhjMTQuMSA5LjcgNDQuNSAxNC44IDczLjUgMTQuOHM1OS4zLTUuMSA3My40LTE0Ljh6TTQ4IDY1LjVjLjItNC4yIDI0LjQtMjAuNyA3NS4yLTIwLjdzNzUgMTYuNSA3NS4yIDIwLjdWNjdjLTIuOCA5LjQtMzQuMSAxOS40LTc1LjIgMTkuNFM1MC43IDc2LjQgNDggNjYuOXptMTU2LjguMWMwLTExLTMxLjgtMjcuMi04MS42LTI3LjJTNDEuNiA1NC41IDQxLjYgNjUuNmwuMyAyLjQgMTcuOCAxMjkuN2MuNCAxNC41IDM5IDE5LjkgNjMuNSAxOS45IDMwLjMgMCA2Mi41LTcgNjMtMTkuOWw3LjYtNTRxNi4zIDEuNSAxMC42IDEuNSA1LjYgMCA3LjktMi44YTYgNiAwIDAgMCAxLjQtNS4zYy0uOS00LjQtNi4xLTkuMi0xNi44LTE1LjNsNy42LTUzLjd6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkFXUyBTaW1wbGUgU3RvcmFnZSBTZXJ2aWNlIChTMyk8L3RpdGxlPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYXdzLXMzLWEiIHgxPSIwJSIgeDI9IjEwMCUiIHkxPSIxMDAlIiB5Mj0iMCUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiMxZjczMTEiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiM2Y2FlM2UiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBmaWxsPSJ1cmwoI2F3cy1zMy1hKSIgZD0iTTAgMGgyNTZ2MjU2SDB6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0ibTE5NC43IDEzNy4zIDEuMi04LjdjMTEuMyA2LjggMTEuNSA5LjYgMTEuNSA5LjdzLTIgMS42LTEyLjctMW0tNi4yLTEuOGE1MDcgNTA3IDAgMCAxLTU4LTIzLjZ2LS4yYTcuNyA3LjcgMCAxIDAtNy42IDcuN3EyLjggMCA0LjktMS44YzEzIDYuMiA0MCAxOC41IDU5LjcgMjQuM2wtNy44IDU1di41YzAgNC45LTIxLjUgMTMuOC01Ni41IDEzLjgtMzUuNSAwLTU3LjEtOS01Ny4xLTEzLjh2LS40TDQ5LjYgNzhjMTQuMSA5LjcgNDQuNSAxNC44IDczLjUgMTQuOHM1OS4zLTUuMSA3My40LTE0Ljh6TTQ4IDY1LjVjLjItNC4yIDI0LjQtMjAuNyA3NS4yLTIwLjdzNzUgMTYuNSA3NS4yIDIwLjdWNjdjLTIuOCA5LjQtMzQuMSAxOS40LTc1LjIgMTkuNFM1MC43IDc2LjQgNDggNjYuOXptMTU2LjguMWMwLTExLTMxLjgtMjcuMi04MS42LTI3LjJTNDEuNiA1NC41IDQxLjYgNjUuNmwuMyAyLjQgMTcuOCAxMjkuN2MuNCAxNC41IDM5IDE5LjkgNjMuNSAxOS45IDMwLjMgMCA2Mi41LTcgNjMtMTkuOWw3LjYtNTRxNi4zIDEuNSAxMC42IDEuNSA1LjYgMCA3LjktMi44YTYgNiAwIDAgMCAxLjQtNS4zYy0uOS00LjQtNi4xLTkuMi0xNi44LTE1LjNsNy42LTUzLjd6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48ZGVmcz48bWFzayBpZD0iYXdzLXMzLW1vbm8tY3V0IiB3aWR0aD0iMjU2IiBoZWlnaHQ9IjI1NiIgeD0iMCIgeT0iMCIgbWFza1VuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PGcgZmlsbD0iI2ZmZiI+PHRpdGxlPkFXUyBTaW1wbGUgU3RvcmFnZSBTZXJ2aWNlIChTMyk8L3RpdGxlPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0wIDBoMjU2djI1NkgweiIvPjxwYXRoIGZpbGw9IiMwMDAiIGQ9Im0xOTQuNyAxMzcuMyAxLjItOC43YzExLjMgNi44IDExLjUgOS42IDExLjUgOS43cy0yIDEuNi0xMi43LTFtLTYuMi0xLjhhNTA3IDUwNyAwIDAgMS01OC0yMy42di0uMmE3LjcgNy43IDAgMSAwLTcuNiA3LjdxMi44IDAgNC45LTEuOGMxMyA2LjIgNDAgMTguNSA1OS43IDI0LjNsLTcuOCA1NXYuNWMwIDQuOS0yMS41IDEzLjgtNTYuNSAxMy44LTM1LjUgMC01Ny4xLTktNTcuMS0xMy44di0uNEw0OS42IDc4YzE0LjEgOS43IDQ0LjUgMTQuOCA3My41IDE0LjhzNTkuMy01LjEgNzMuNC0xNC44ek00OCA2NS41Yy4yLTQuMiAyNC40LTIwLjcgNzUuMi0yMC43czc1IDE2LjUgNzUuMiAyMC43VjY3Yy0yLjggOS40LTM0LjEgMTkuNC03NS4yIDE5LjRTNTAuNyA3Ni40IDQ4IDY2Ljl6bTE1Ni44LjFjMC0xMS0zMS44LTI3LjItODEuNi0yNy4yUzQxLjYgNTQuNSA0MS42IDY1LjZsLjMgMi40IDE3LjggMTI5LjdjLjQgMTQuNSAzOSAxOS45IDYzLjUgMTkuOSAzMC4zIDAgNjIuNS03IDYzLTE5LjlsNy42LTU0cTYuMyAxLjUgMTAuNiAxLjUgNS42IDAgNy45LTIuOGE2IDYgMCAwIDAgMS40LTUuM2MtLjktNC40LTYuMS05LjItMTYuOC0xNS4zbDcuNi01My43eiIvPjwvZz48L21hc2s+PC9kZWZzPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTAgMGgyNTZ2MjU2SDB6IiBtYXNrPSJ1cmwoI2F3cy1zMy1tb25vLWN1dCkiLz48L3N2Zz4K\") center / contain no-repeat";

export type AwsS3LogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** AWS S3, brand colour #1B660F. */
export function AwsS3Logo({ size = 48, variant = "icon", color = "currentColor", alt = "AWS S3", style, ...props }: AwsS3LogoProps) {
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
      src={variant === "dark" ? dark : icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default AwsS3Logo;
