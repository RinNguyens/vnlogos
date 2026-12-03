// JetBrains logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIuMzQ1IDIzLjk5N0EyLjM0NyAyLjM0NyAwIDAgMSAwIDIxLjY1MlYxMC45ODhDMCA5LjY2NS41MzUgOC4zNyAxLjQ3MyA3LjQzM2w1Ljk2NS01Ljk2MUE1IDUgMCAwIDEgMTAuOTg5IDBoMTAuNjY2QTIuMzQ3IDIuMzQ3IDAgMCAxIDI0IDIuMzQ1djEwLjY2NGE1LjA2IDUuMDYgMCAwIDEtMS40NzMgMy41NTRsLTUuOTY1IDUuOTY1QTUuMDIgNS4wMiAwIDAgMSAxMy4wMDcgMjR2LS4wMDN6bTguOTY5LTYuODU0SDUuNDg2djEuMzcxaDUuODI4ek0zLjk2MyA2LjUxNGgxMy41MjN2MTMuNTE5bDQuMjU3LTQuMjU3YTMuOTQgMy45NCAwIDAgMCAxLjE0Ni0yLjc2N1YyLjM0NWMwLS42NzgtLjU1Mi0xLjIzNC0xLjIzNC0xLjIzNEgxMC45ODlhMy45IDMuOSAwIDAgMC0yLjc2NyAxLjE0NXptLS4xOTIuMTkyTDIuMjU2IDguMjJhMy45NCAzLjk0IDAgMCAwLTEuMTQ1IDIuNzY4djEwLjY2NGMwIC42NzguNTUyIDEuMjM0IDEuMjM0IDEuMjM0aDEwLjY2NmEzLjkgMy45IDAgMCAwIDIuNzY3LTEuMTQ2bDEuNTEyLTEuNTExSDMuNzcxeiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIuMzQ1IDIzLjk5N0EyLjM0NyAyLjM0NyAwIDAgMSAwIDIxLjY1MlYxMC45ODhDMCA5LjY2NS41MzUgOC4zNyAxLjQ3MyA3LjQzM2w1Ljk2NS01Ljk2MUE1IDUgMCAwIDEgMTAuOTg5IDBoMTAuNjY2QTIuMzQ3IDIuMzQ3IDAgMCAxIDI0IDIuMzQ1djEwLjY2NGE1LjA2IDUuMDYgMCAwIDEtMS40NzMgMy41NTRsLTUuOTY1IDUuOTY1QTUuMDIgNS4wMiAwIDAgMSAxMy4wMDcgMjR2LS4wMDN6bTguOTY5LTYuODU0SDUuNDg2djEuMzcxaDUuODI4ek0zLjk2MyA2LjUxNGgxMy41MjN2MTMuNTE5bDQuMjU3LTQuMjU3YTMuOTQgMy45NCAwIDAgMCAxLjE0Ni0yLjc2N1YyLjM0NWMwLS42NzgtLjU1Mi0xLjIzNC0xLjIzNC0xLjIzNEgxMC45ODlhMy45IDMuOSAwIDAgMC0yLjc2NyAxLjE0NXptLS4xOTIuMTkyTDIuMjU2IDguMjJhMy45NCAzLjk0IDAgMCAwLTEuMTQ1IDIuNzY4djEwLjY2NGMwIC42NzguNTUyIDEuMjM0IDEuMjM0IDEuMjM0aDEwLjY2NmEzLjkgMy45IDAgMCAwIDIuNzY3LTEuMTQ2bDEuNTEyLTEuNTExSDMuNzcxeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMi4zNDUgMjMuOTk3QTIuMzQ3IDIuMzQ3IDAgMCAxIDAgMjEuNjUyVjEwLjk4OEMwIDkuNjY1LjUzNSA4LjM3IDEuNDczIDcuNDMzbDUuOTY1LTUuOTYxQTUgNSAwIDAgMSAxMC45ODkgMGgxMC42NjZBMi4zNDcgMi4zNDcgMCAwIDEgMjQgMi4zNDV2MTAuNjY0YTUuMDYgNS4wNiAwIDAgMS0xLjQ3MyAzLjU1NGwtNS45NjUgNS45NjVBNS4wMiA1LjAyIDAgMCAxIDEzLjAwNyAyNHYtLjAwM3ptOC45NjktNi44NTRINS40ODZ2MS4zNzFoNS44Mjh6TTMuOTYzIDYuNTE0aDEzLjUyM3YxMy41MTlsNC4yNTctNC4yNTdhMy45NCAzLjk0IDAgMCAwIDEuMTQ2LTIuNzY3VjIuMzQ1YzAtLjY3OC0uNTUyLTEuMjM0LTEuMjM0LTEuMjM0SDEwLjk4OWEzLjkgMy45IDAgMCAwLTIuNzY3IDEuMTQ1em0tLjE5Mi4xOTJMMi4yNTYgOC4yMmEzLjk0IDMuOTQgMCAwIDAtMS4xNDUgMi43Njh2MTAuNjY0YzAgLjY3OC41NTIgMS4yMzQgMS4yMzQgMS4yMzRoMTAuNjY2YTMuOSAzLjkgMCAwIDAgMi43NjctMS4xNDZsMS41MTItMS41MTFIMy43NzF6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type JetbrainsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** JetBrains, brand colour #000000. */
export function JetbrainsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "JetBrains", style, ...props }: JetbrainsLogoProps) {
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

export default JetbrainsLogo;
