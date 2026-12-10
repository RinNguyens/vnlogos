// Terminal logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIxMCI+PHJlY3Qgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyMDkuMzQyIiByeD0iNSIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0yOC4yNDEgMjEuNzc0cS0xLjI4My0xLjI4NC0zLjA5OC0xLjI4NHQtMy4xMSAxLjI5NmMtLjg1Mi44NTItMS4yODQgMS44ODgtMS4yODQgMy4wOThzLjQzMiAyLjI0NyAxLjI4NCAzLjA5OGwxMy40NDIgMTMuNDQyLTEzLjQzIDEzLjQzYy0uODY0Ljg2NC0xLjI5NiAxLjktMS4zMDggMy4xMS4wMTIgMS4yMS40NDQgMi4yNDcgMS4yOTYgMy4wOTguODY0Ljg1MiAxLjkgMS4yODQgMy4wOTggMS4yOTYgMS4yMjIgMCAyLjI1OS0uNDMyIDMuMTIzLTEuMjk2bDE0LjkzNS0xNC45NDdjMy4xMzUtMy4xMjMgMy4xMzUtNi4yNTggMC05LjM5NHptNTguNTQ1IDMzLjEwNGMtLjg2NC0uODY0LTEuOTEzLTEuMjk2LTMuMTM1LTEuMjk2di0uMDA2SDU0LjgxN3YuMDA2Yy0xLjIyMiAwLTIuMjYuNDMyLTMuMTIzIDEuMjk2cy0xLjI5NiAxLjkwMS0xLjI5NiAzLjEyMy40MzIgMi4yNzEgMS4yOTYgMy4xMzUgMS45IDEuMjk2IDMuMTIzIDEuMjk2di0uMDA2SDgzLjY1di4wMDZjMS4yMjIgMCAyLjI3LS40MzIgMy4xMzUtMS4yOTZzMS4yOTYtMS45MTMgMS4yOTYtMy4xMzUtLjQzMi0yLjI1OS0xLjI5Ni0zLjEyMyIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIxMCI+PHJlY3Qgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyMDkuMzQyIiByeD0iNSIvPjxwYXRoIGZpbGw9IiMwYTBhMGEiIGQ9Ik0yOC4yNDEgMjEuNzc0cS0xLjI4My0xLjI4NC0zLjA5OC0xLjI4NHQtMy4xMSAxLjI5NmMtLjg1Mi44NTItMS4yODQgMS44ODgtMS4yODQgMy4wOThzLjQzMiAyLjI0NyAxLjI4NCAzLjA5OGwxMy40NDIgMTMuNDQyLTEzLjQzIDEzLjQzYy0uODY0Ljg2NC0xLjI5NiAxLjktMS4zMDggMy4xMS4wMTIgMS4yMS40NDQgMi4yNDcgMS4yOTYgMy4wOTguODY0Ljg1MiAxLjkgMS4yODQgMy4wOTggMS4yOTYgMS4yMjIgMCAyLjI1OS0uNDMyIDMuMTIzLTEuMjk2bDE0LjkzNS0xNC45NDdjMy4xMzUtMy4xMjMgMy4xMzUtNi4yNTggMC05LjM5NHptNTguNTQ1IDMzLjEwNGMtLjg2NC0uODY0LTEuOTEzLTEuMjk2LTMuMTM1LTEuMjk2di0uMDA2SDU0LjgxN3YuMDA2Yy0xLjIyMiAwLTIuMjYuNDMyLTMuMTIzIDEuMjk2cy0xLjI5NiAxLjkwMS0xLjI5NiAzLjEyMy40MzIgMi4yNzEgMS4yOTYgMy4xMzUgMS45IDEuMjk2IDMuMTIzIDEuMjk2di0uMDA2SDgzLjY1di4wMDZjMS4yMjIgMCAyLjI3LS40MzIgMy4xMzUtMS4yOTZzMS4yOTYtMS45MTMgMS4yOTYtMy4xMzUtLjQzMi0yLjI1OS0xLjI5Ni0zLjEyMyIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjEwIj48ZGVmcz48bWFzayBpZD0idGVybWluYWwtbW9uby1jdXQiIG1hc2tVbml0cz0idXNlclNwYWNlT25Vc2UiIHg9IjAiIHk9IjAiIHdpZHRoPSIyNTYiIGhlaWdodD0iMjEwIj48ZyBmaWxsPSIjZmZmIj48cmVjdCB3aWR0aD0iMjU2IiBoZWlnaHQ9IjIwOS4zNDIiIHJ4PSI1Ii8+PHBhdGggZmlsbD0iIzAwMCIgZD0iTTI4LjI0MSAyMS43NzRxLTEuMjgzLTEuMjg0LTMuMDk4LTEuMjg0dC0zLjExIDEuMjk2Yy0uODUyLjg1Mi0xLjI4NCAxLjg4OC0xLjI4NCAzLjA5OHMuNDMyIDIuMjQ3IDEuMjg0IDMuMDk4bDEzLjQ0MiAxMy40NDItMTMuNDMgMTMuNDNjLS44NjQuODY0LTEuMjk2IDEuOS0xLjMwOCAzLjExLjAxMiAxLjIxLjQ0NCAyLjI0NyAxLjI5NiAzLjA5OC44NjQuODUyIDEuOSAxLjI4NCAzLjA5OCAxLjI5NiAxLjIyMiAwIDIuMjU5LS40MzIgMy4xMjMtMS4yOTZsMTQuOTM1LTE0Ljk0N2MzLjEzNS0zLjEyMyAzLjEzNS02LjI1OCAwLTkuMzk0em01OC41NDUgMzMuMTA0Yy0uODY0LS44NjQtMS45MTMtMS4yOTYtMy4xMzUtMS4yOTZ2LS4wMDZINTQuODE3di4wMDZjLTEuMjIyIDAtMi4yNi40MzItMy4xMjMgMS4yOTZzLTEuMjk2IDEuOTAxLTEuMjk2IDMuMTIzLjQzMiAyLjI3MSAxLjI5NiAzLjEzNSAxLjkgMS4yOTYgMy4xMjMgMS4yOTZ2LS4wMDZIODMuNjV2LjAwNmMxLjIyMiAwIDIuMjctLjQzMiAzLjEzNS0xLjI5NnMxLjI5Ni0xLjkxMyAxLjI5Ni0zLjEzNS0uNDMyLTIuMjU5LTEuMjk2LTMuMTIzIi8+PC9nPjwvbWFzaz48L2RlZnM+PHJlY3QgeD0iMCIgeT0iMCIgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyMTAiIGZpbGw9ImN1cnJlbnRDb2xvciIgbWFzaz0idXJsKCN0ZXJtaW5hbC1tb25vLWN1dCkiLz48L3N2Zz4K\") center / contain no-repeat";

export type TerminalLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Terminal. */
export function TerminalLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Terminal", style, ...props }: TerminalLogoProps) {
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

export default TerminalLogo;
