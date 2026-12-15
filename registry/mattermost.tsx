// Mattermost logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iIzAwNThjYyIgZD0iTTYuOCA4N0ExMjggMTI4IDAgMCAxIDEzMS40IDBMMTE0IDIwLjdhOTIgOTIgMCAwIDAtNzEuNCA2MC41Yy0xNi40IDQ4LjQgMTEgMTAxLjMgNjEuMyAxMTguM3MxMDQuMi04LjQgMTIwLjUtNTYuN2E5MiA5MiAwIDAgMC0xOS43LTkxLjJsLTEuNC0yNy4yQTEyOCAxMjggMCAxIDEgNi44IDg3bTE1OC40LTc1YTMgMyAwIDAgMSAyLjEtLjIgMyAzIDAgMCAxIDEuNiAxLjRoLjF2LjJsLjUgMS4yLjIgNXY2LjJsLjUgMTkgLjcgMjEuOCAxIDM4di4yYzAgMi4yLS41IDE4LTExLjggMjkuMWEzNSAzNSAwIDAgMS0zNi42IDcuNSAzNSAzNSAwIDAgMS0yNC42LTI4LjIgNDMgNDMgMCAwIDEgNy44LTI5LjVsLjItLjMuNS0uNiAyMy44LTI5LjYgMTMuOS0xN0wxNTcgMjEuNmwzLjUtNC42LjQtLjUgMS43LTIuMS4zLS40IDEtMS4yIDEtLjZ6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuMDggMGExMiAxMiAwIDEgMCA2Ljk3IDIuMjlsLjEzIDIuNTVhOC42IDguNiAwIDAgMSAxLjg1IDguNTVjLTEuNTMgNC41My02LjYgNi45MS0xMS4zIDUuMzItNC43LTEuNi03LjI4LTYuNTYtNS43NC0xMS4xYTguNiA4LjYgMCAwIDEgNi42OS01LjY2TDEyLjMyIDB6bTMuNTMgMS4xLS4xMi4wMi0uMTIuMDdjLS4xNC4xNC0uNjUuODMtLjY1LjgzTDEzLjYgMy40bC0xLjMgMS41OS0yLjIzIDIuNzdzLTEuMDMgMS4yOC0uOCAyLjg1YTMuMyAzLjMgMCAwIDAgMi4zIDIuNjVjLjkxLjMgMi4zLjQgMy40NC0uNyAxLjE0LTEuMTIgMS4xLTIuNzUgMS4xLTIuNzVsLS4wOS0zLjU2LS4wNy0yLjA1LS4wNC0xLjc4czAtLjg2LS4wMi0xLjA2bC0uMDQtLjF2LS4wMmgtLjAxYS4zLjMgMCAwIDAtLjIzLS4xNSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type MattermostLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Mattermost, brand colour #0058CC. */
export function MattermostLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Mattermost", style, ...props }: MattermostLogoProps) {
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

export default MattermostLogo;
