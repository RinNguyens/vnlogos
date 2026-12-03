// Stimulus logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM3N2U4YjkiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTS43MDQgMEEuNzA0LjcwNCAwIDAgMCAwIC43MDR2Mi44MjRoNS42NDhhMy4xIDMuMSAwIDAgMSAxLjMxMi4zNmwzLjIzMiAxLjlhLjQuNCAwIDAgMSAwIC43MTJsLTEuNTM2LjkwNGExLjMxIDEuMzEgMCAwIDEtMS4yIDBsLTEuMi0uN2EzLjEgMy4xIDAgMCAwLTEuMzE2LS4zNkgwdjQuMjM2aDQuOTRhMyAzIDAgMCAwIDEuMzE2LS4zNmwxMC44LTYuMzQ0YTMgMyAwIDAgMSAxLjMxMi0uMzZIMjRWLjY5MkEuNzA0LjcwNCAwIDAgMCAyMy4yOTYgMHpNMTkuMDYgNi4zNTJhMy4xIDMuMSAwIDAgMC0xLjMxNi4zNmwtMTAuOCA2LjM0OGEzLjEgMy4xIDAgMCAxLTEuMzEyLjM2SDB2NC4yMzZoNC45NGEzLjEgMy4xIDAgMCAwIDEuMzE2LS4zNmwxMC44LTYuMzQ4YTMuMSAzLjEgMCAwIDEgMS4zMTItLjM2SDI0VjYuMzUyaC0zLjM3NnptMCA3LjA3MmEzLjEgMy4xIDAgMCAwLTEuMzE2LjM2bC0xMC44IDYuMzQ0YTMgMyAwIDAgMS0xLjMxMi4zNkgwdjIuODI0QS43MS43MSAwIDAgMCAuNzA0IDI0aDIyLjU5MmEuNzEuNzEgMCAwIDAgLjcwNC0uN3YtMi44MjRoLTUuNjQ4YTMgMyAwIDAgMS0xLjMxMi0uMzZsLTMuMjMyLTEuODk2YS40LjQgMCAwIDEgMC0uNzE2bDEuNTM2LS45YTEuMzEgMS4zMSAwIDAgMSAxLjIgMGwxLjIuNjk2YTMgMyAwIDAgMCAxLjMxNi4zNkgyNHYtNC4yMzZoLTMuMzc2eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNLjcwNCAwQS43MDQuNzA0IDAgMCAwIDAgLjcwNHYyLjgyNGg1LjY0OGEzLjEgMy4xIDAgMCAxIDEuMzEyLjM2bDMuMjMyIDEuOWEuNC40IDAgMCAxIDAgLjcxMmwtMS41MzYuOTA0YTEuMzEgMS4zMSAwIDAgMS0xLjIgMGwtMS4yLS43YTMuMSAzLjEgMCAwIDAtMS4zMTYtLjM2SDB2NC4yMzZoNC45NGEzIDMgMCAwIDAgMS4zMTYtLjM2bDEwLjgtNi4zNDRhMyAzIDAgMCAxIDEuMzEyLS4zNkgyNFYuNjkyQS43MDQuNzA0IDAgMCAwIDIzLjI5NiAwek0xOS4wNiA2LjM1MmEzLjEgMy4xIDAgMCAwLTEuMzE2LjM2bC0xMC44IDYuMzQ4YTMuMSAzLjEgMCAwIDEtMS4zMTIuMzZIMHY0LjIzNmg0Ljk0YTMuMSAzLjEgMCAwIDAgMS4zMTYtLjM2bDEwLjgtNi4zNDhhMy4xIDMuMSAwIDAgMSAxLjMxMi0uMzZIMjRWNi4zNTJoLTMuMzc2em0wIDcuMDcyYTMuMSAzLjEgMCAwIDAtMS4zMTYuMzZsLTEwLjggNi4zNDRhMyAzIDAgMCAxLTEuMzEyLjM2SDB2Mi44MjRBLjcxLjcxIDAgMCAwIC43MDQgMjRoMjIuNTkyYS43MS43MSAwIDAgMCAuNzA0LS43di0yLjgyNGgtNS42NDhhMyAzIDAgMCAxLTEuMzEyLS4zNmwtMy4yMzItMS44OTZhLjQuNCAwIDAgMSAwLS43MTZsMS41MzYtLjlhMS4zMSAxLjMxIDAgMCAxIDEuMiAwbDEuMi42OTZhMyAzIDAgMCAwIDEuMzE2LjM2SDI0di00LjIzNmgtMy4zNzZ6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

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
