// Stimulus logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM3N2U4YjkiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTS43IDBhLjcuNyAwIDAgMC0uNy43djIuODNoNS42NWEzIDMgMCAwIDEgMS4zMS4zNmwzLjIzIDEuOWEuNC40IDAgMCAxIDAgLjcxbC0xLjUzLjlhMS4zIDEuMyAwIDAgMS0xLjIgMGwtMS4yLS43YTMgMyAwIDAgMC0xLjMyLS4zNkgwdjQuMjRoNC45NGEzIDMgMCAwIDAgMS4zMi0uMzZsMTAuOC02LjM0YTMgMyAwIDAgMSAxLjMtLjM2SDI0Vi42OWEuNy43IDAgMCAwLS43LS42OXptMTguMzYgNi4zNWEzIDMgMCAwIDAtMS4zMi4zNmwtMTAuOCA2LjM1YTMgMyAwIDAgMS0xLjMuMzZIMHY0LjI0aDQuOTRhMyAzIDAgMCAwIDEuMzItLjM2bDEwLjgtNi4zNWEzIDMgMCAwIDEgMS4zLS4zNkgyNFY2LjM1aC0zLjM4em0wIDcuMDdhMyAzIDAgMCAwLTEuMzIuMzZsLTEwLjggNi4zNWEzIDMgMCAwIDEtMS4zLjM2SDB2Mi44MmEuNy43IDAgMCAwIC43LjY5aDIyLjZhLjcuNyAwIDAgMCAuNy0uN3YtMi44MmgtNS42NWEzIDMgMCAwIDEtMS4zMS0uMzZsLTMuMjMtMS45YS40LjQgMCAwIDEgMC0uNzJsMS41My0uOWExLjMgMS4zIDAgMCAxIDEuMiAwbDEuMi43YTMgMyAwIDAgMCAxLjMyLjM2SDI0di00LjI0aC0zLjM4eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNLjcgMGEuNy43IDAgMCAwLS43Ljd2Mi44M2g1LjY1YTMgMyAwIDAgMSAxLjMxLjM2bDMuMjMgMS45YS40LjQgMCAwIDEgMCAuNzFsLTEuNTMuOWExLjMgMS4zIDAgMCAxLTEuMiAwbC0xLjItLjdhMyAzIDAgMCAwLTEuMzItLjM2SDB2NC4yNGg0Ljk0YTMgMyAwIDAgMCAxLjMyLS4zNmwxMC44LTYuMzRhMyAzIDAgMCAxIDEuMy0uMzZIMjRWLjY5YS43LjcgMCAwIDAtLjctLjY5em0xOC4zNiA2LjM1YTMgMyAwIDAgMC0xLjMyLjM2bC0xMC44IDYuMzVhMyAzIDAgMCAxLTEuMy4zNkgwdjQuMjRoNC45NGEzIDMgMCAwIDAgMS4zMi0uMzZsMTAuOC02LjM1YTMgMyAwIDAgMSAxLjMtLjM2SDI0VjYuMzVoLTMuMzh6bTAgNy4wN2EzIDMgMCAwIDAtMS4zMi4zNmwtMTAuOCA2LjM1YTMgMyAwIDAgMS0xLjMuMzZIMHYyLjgyYS43LjcgMCAwIDAgLjcuNjloMjIuNmEuNy43IDAgMCAwIC43LS43di0yLjgyaC01LjY1YTMgMyAwIDAgMS0xLjMxLS4zNmwtMy4yMy0xLjlhLjQuNCAwIDAgMSAwLS43MmwxLjUzLS45YTEuMyAxLjMgMCAwIDEgMS4yIDBsMS4yLjdhMyAzIDAgMCAwIDEuMzIuMzZIMjR2LTQuMjRoLTMuMzh6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type StimulusLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Stimulus, brand colour #77E8B9. */
export function StimulusLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Stimulus", style, ...props }: StimulusLogoProps) {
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

export default StimulusLogo;
