// GitHub Sponsors logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNlYTRhYWEiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE3LjYyNSAxLjQ5OWMtMi4zMiAwLTQuMzU0IDEuMjAzLTUuNjI1IDMuMDMtMS4yNzEtMS44MjctMy4zMDUtMy4wMy01LjYyNS0zLjAzQzMuMTI5IDEuNDk5IDAgNC4yNTMgMCA4LjI0OWMwIDQuMjc1IDMuMDY4IDcuODQ3IDUuODI4IDEwLjIyN2EzMyAzMyAwIDAgMCA1LjYxNiAzLjg3NmwuMDI4LjAxNy4wMDguMDAzLS4wMDEuMDAzYy4xNjMuMDg1LjM0Mi4xMjYuNTIxLjEyNS4xNzkuMDAxLjM1OC0uMDQxLjUyMS0uMTI1bC0uMDAxLS4wMDMuMDA4LS4wMDMuMDI4LS4wMTdhMzMgMzMgMCAwIDAgNS42MTYtMy44NzZDMjAuOTMyIDE2LjA5NiAyNCAxMi41MjQgMjQgOC4yNDljMC0zLjk5Ni0zLjEyOS02Ljc1LTYuMzc1LTYuNzVtLS45MTkgMTUuMjc1YTMxIDMxIDAgMCAxLTQuNzAzIDMuMzE2bC0uMDA0LS4wMDItLjAwNC4wMDJhMzEgMzEgMCAwIDEtNC43MDMtMy4zMTZjLTIuNjc3LTIuMzA3LTUuMDQ3LTUuMjk4LTUuMDQ3LTguNTIzIDAtMi43NTQgMi4xMjEtNC41IDQuMTI1LTQuNSAyLjA2IDAgMy45MTQgMS40NzkgNC41NDQgMy42ODQuMTQzLjQ5NS41OTYuNzk3IDEuMDg2Ljc5Ni40OS4wMDEuOTQzLS4zMDIgMS4wODUtLjc5Ni42My0yLjIwNSAyLjQ4NC0zLjY4NCA0LjU0NC0zLjY4NCAyLjAwNCAwIDQuMTI1IDEuNzQ2IDQuMTI1IDQuNSAwIDMuMjI1LTIuMzcgNi4yMTYtNS4wNDggOC41MjMiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTcuNjMgMS41QTYuOSA2LjkgMCAwIDAgMTIgNC41MyA2LjkgNi45IDAgMCAwIDYuMzggMS41IDYuNiA2LjYgMCAwIDAgMCA4LjI1YzAgNC4yNyAzLjA3IDcuODUgNS44MyAxMC4yM2EzMyAzMyAwIDAgMCA1LjYxIDMuODdsLjAzLjAyaC4wMXEuMjUuMTMuNTIuMTN0LjUyLS4xMnYtLjAxbC4wNC0uMDJhMzMgMzMgMCAwIDAgNS42MS0zLjg3QzIwLjkzIDE2LjEgMjQgMTIuNTIgMjQgOC4yNWMwLTQtMy4xMy02Ljc1LTYuMzctNi43NW0tLjkyIDE1LjI3QTMxIDMxIDAgMCAxIDEyIDIwLjFhMzEgMzEgMCAwIDEtNC43LTMuMzJjLTIuNjgtMi4zLTUuMDUtNS4zLTUuMDUtOC41MiAwLTIuNzUgMi4xMi00LjUgNC4xMi00LjVhNC44NSA0Ljg1IDAgMCAxIDQuNTQgMy42OWMuMTUuNDkuNi44IDEuMDkuOHMuOTQtLjMxIDEuMDktLjhhNC44NSA0Ljg1IDAgMCAxIDQuNTQtMy42OWMyIDAgNC4xMiAxLjc1IDQuMTIgNC41IDAgMy4yMy0yLjM3IDYuMjItNS4wNCA4LjUyIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type GithubSponsorsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** GitHub Sponsors, brand colour #EA4AAA. */
export function GithubSponsorsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "GitHub Sponsors", style, ...props }: GithubSponsorsLogoProps) {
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

export default GithubSponsorsLogo;
