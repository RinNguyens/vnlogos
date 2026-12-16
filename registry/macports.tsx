// MacPorts logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxZTc5ZTkiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE0LjA1NSA0LjE1NGMtMS4zMjMgMC0yLjM5NSAxLjE2LTIuMzk1IDIuNTkzdjEwLjUwNmMwIDEuNDMyIDEuMDcyIDIuNTkzIDIuMzk1IDIuNTkzaDcuNTVjMS4zMjMgMCAyLjM5NS0xLjE2MSAyLjM5NS0yLjU5M1Y2Ljc0N2MwLTEuNDMyLTEuMDcyLTIuNTkzLTIuMzk1LTIuNTkzem0zLjYwNCAzLjAwNGMxLjM0IDAgMi4yOTYuMjU2IDIuOTM4Ljc3LjYyOC40ODUgMS4wMjcgMS4yODMgMS4wMjcgMi4yMjUgMCAuOTQxLS4zIDEuNzU0LS44ODQgMi4yODItLjc0Mi42ODUtMS44NCAxLjAxMy0zLjEyNCAxLjAxMy0uMjg1IDAtLjU0Mi0uMDE1LS43NDEtLjA1N3YzLjQ1MUgxNC43MlY3LjM1N2MuNjctLjExNCAxLjYxMi0uMiAyLjkzOC0uMnpNLjYxNCA3LjE5MyAwIDE2LjgwN2gyLjAxMWwuMTg2LTMuNjUyYy4wNTctMS4xOTguMTE0LTIuNjgxLjE1Ni0zLjk3OWguMDI5Yy4yNDMgMS4yNTUuNTU3IDIuNjI0Ljg3IDMuNzY1TDQuMjggMTYuNjVoMS42OTdsMS4xNy0zLjc1MUE2MC42IDYwLjYgMCAwIDAgOC4yMyA5LjE3NmguMDI5YzAgMS4zOTguMDQyIDIuNzk2LjA4NSAzLjk1bC4xNTcgMy42OGgyLjExTDEwLjEgNy4xOTRINy4yNDZsLTEuMDEzIDMuMTk1YTUzLjE5NiA1My4xOTYgMCAwIDAtLjkxMyAzLjQ1MmgtLjA1N2E0MS40MyA0MS40MyAwIDAgMC0uODEzLTMuNDM4TDMuNTEgNy4xOTN6bTE3LjE0NSAxLjYyYy0uNDI4IDAtLjcyNy4wMjgtLjg4NC4wN3YyLjgzOWMuMTg1LjA0My4zOTkuMDU3LjcyNy4wNTcgMS4xNTUgMCAxLjg2OC0uNTg1IDEuODY4LTEuNTU1IDAtLjg4NC0uNjEzLTEuNDEyLTEuNzExLTEuNDEyeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTQuMDYgNC4xNWMtMS4zMyAwLTIuNCAxLjE2LTIuNCAyLjZ2MTAuNWMwIDEuNDQgMS4wNyAyLjYgMi40IDIuNmg3LjU0YzEuMzMgMCAyLjQtMS4xNyAyLjQtMi42VjYuNzVjMC0xLjQzLTEuMDctMi42LTIuNC0yLjZ6bTMuNiAzcTIgMCAyLjk0Ljc4YTIuOCAyLjggMCAwIDEgMS4wMiAyLjIyIDMgMyAwIDAgMS0uODggMi4yOCA0LjUgNC41IDAgMCAxLTMuMTIgMS4wMnEtLjQ0IDAtLjc1LS4wNnYzLjQ1aC0yLjE1VjcuMzZjLjY3LS4xMiAxLjYxLS4yIDIuOTQtLjJ6TS42IDcuMiAwIDE2LjgxaDIuMDFsLjE5LTMuNjUuMTUtMy45OGguMDNjLjI1IDEuMjUuNTYgMi42Mi44NyAzLjc2bDEuMDMgMy43MWgxLjdsMS4xNy0zLjc1YTYxIDYxIDAgMCAwIDEuMDgtMy43MmguMDNjMCAxLjQuMDQgMi44LjA4IDMuOTVsLjE2IDMuNjhoMi4xMWwtLjUxLTkuNjJINy4yNWwtMS4wMiAzLjJhNTMgNTMgMCAwIDAtLjkxIDMuNDVoLS4wNmE0MSA0MSAwIDAgMC0uODEtMy40NGwtLjk0LTMuMnptMTcuMTUgMS42MnEtLjY1IDAtLjg5LjA3djIuODRjLjE5LjA0LjQuMDYuNzMuMDYgMS4xNiAwIDEuODctLjU5IDEuODctMS41NiAwLS44OC0uNjEtMS40LTEuNzEtMS40Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type MacportsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** MacPorts, brand colour #1E79E9. */
export function MacportsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "MacPorts", style, ...props }: MacportsLogoProps) {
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

export default MacportsLogo;
