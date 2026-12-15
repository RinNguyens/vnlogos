// Vivaldi logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJ2aXZhbGRpLWEiIHgxPSIyMSUiIHgyPSI3NS44JSIgeTE9IjUuMSUiIHkyPSIxMDAuNCUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3Atb3BhY2l0eT0iLjIiLz48c3RvcCBvZmZzZXQ9Ijc5JSIgc3RvcC1vcGFjaXR5PSIuMSIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9IiNlZjM5MzkiIGQ9Ik0xMjggMjU2YzU2IDAgODcuMyAwIDEwNy42LTIwLjRDMjU2IDIxNS4zIDI1NiAxODQuMSAyNTYgMTI4czAtODcuMy0yMC40LTEwNy42QzIxNS4zIDAgMTg0LjEgMCAxMjggMFM0MC43IDAgMjAuNCAyMC40IDAgNzEuOSAwIDEyOHMwIDg3LjMgMjAuNCAxMDcuNkM0MC43IDI1NiA3MS45IDI1NiAxMjggMjU2Ii8+PHBhdGggZmlsbD0idXJsKCN2aXZhbGRpLWEpIiBkPSJNMjExLjIgODAuNmMtNi4yLTExLjEtMTYuOC0yMC4yLTI2LjgtMjguMXMtMTkuOC0xMi43LTMyLjEtMTZhOTMgOTMgMCAwIDAtMzcuNS0xLjlBODggODggMCAwIDAgNTMgNjkuOEM0NS4yIDgwIDQwLjEgOTAgMzcgMTAyLjRzLTQuNCAyNi0yLjYgMzguNiA0IDI0LjYgMTAuNiAzNS41bC41IDEgNDUuMSA3OHExMS4zLjQgMjQuMy40aDEyLjhxMzAuOC42IDYxLjMtMS45YzIwLjQtMi4yIDM1LTcuMiA0Ni4zLTE4LjUgMTYuNS0xNi41IDE5LjYtNDAuMSAyMC4yLTc4LjN6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTE5NS44IDYwQTk2IDk2IDAgMCAwIDkxLjIgMzkuNGE5NiA5NiAwIDAgMC00MyAzNS40IDk2IDk2IDAgMCAwIDAgMTA2LjYgOTYgOTYgMCAwIDAgNDMgMzUuNEE5NiA5NiAwIDAgMCAxOTUuOCAxOTZhOTYgOTYgMCAwIDAgMjAuOS0xMDQuNyA5NiA5NiAwIDAgMC0yMC45LTMxLjFtLTUuNyA0NC4yTDE0Mi42IDE4N2ExNiAxNiAwIDAgMS0xMyA4LjYgMTUgMTUgMCAwIDEtMTUtOGwtMzAtNTEuOS0xOC0zMS43YTE2IDE2IDAgMCAxIDEzLTI0LjFBMTYgMTYgMCAwIDEgOTQgODhsMTMuMyAyMy4ycTQuNyA4LjQgOS42IDE2LjZhMjUgMjUgMCAwIDAgOC44IDkuMyAyNSAyNSAwIDAgMCAxMi4yIDMuNyAyNS42IDI1LjYgMCAwIDAgMjctMjIuOHEwLTEuNi4zLTIuNmEyNyAyNyAwIDAgMC0yLjctMTIgMTYgMTYgMCAwIDEgMTUuOC0yMy4zIDE2IDE2IDAgMCAxIDExLjUgNyAxNiAxNiAwIDAgMSAyLjUgNi41cS42IDUuNy0yLjMgMTAuNiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48ZGVmcz48bWFzayBpZD0idml2YWxkaS1tb25vLWN1dCIgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyNTYiIHg9IjAiIHk9IjAiIG1hc2tVbml0cz0idXNlclNwYWNlT25Vc2UiPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xMjggMjU2YzU2IDAgODcuMyAwIDEwNy42LTIwLjRDMjU2IDIxNS4zIDI1NiAxODQuMSAyNTYgMTI4czAtODcuMy0yMC40LTEwNy42QzIxNS4zIDAgMTg0LjEgMCAxMjggMFM0MC43IDAgMjAuNCAyMC40IDAgNzEuOSAwIDEyOHMwIDg3LjMgMjAuNCAxMDcuNkM0MC43IDI1NiA3MS45IDI1NiAxMjggMjU2Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTIxMS4yIDgwLjZjLTYuMi0xMS4xLTE2LjgtMjAuMi0yNi44LTI4LjFzLTE5LjgtMTIuNy0zMi4xLTE2YTkzIDkzIDAgMCAwLTM3LjUtMS45QTg4IDg4IDAgMCAwIDUzIDY5LjhDNDUuMiA4MCA0MC4xIDkwIDM3IDEwMi40cy00LjQgMjYtMi42IDM4LjYgNCAyNC42IDEwLjYgMzUuNWwuNSAxIDQ1LjEgNzhxMTEuMy40IDI0LjMuNGgxMi44cTMwLjguNiA2MS4zLTEuOWMyMC40LTIuMiAzNS03LjIgNDYuMy0xOC41IDE2LjUtMTYuNSAxOS42LTQwLjEgMjAuMi03OC4zeiIvPjxwYXRoIGQ9Ik0xOTUuOCA2MEE5NiA5NiAwIDAgMCA5MS4yIDM5LjRhOTYgOTYgMCAwIDAtNDMgMzUuNCA5NiA5NiAwIDAgMCAwIDEwNi42IDk2IDk2IDAgMCAwIDQzIDM1LjRBOTYgOTYgMCAwIDAgMTk1LjggMTk2YTk2IDk2IDAgMCAwIDIwLjktMTA0LjcgOTYgOTYgMCAwIDAtMjAuOS0zMS4xbS01LjcgNDQuMkwxNDIuNiAxODdhMTYgMTYgMCAwIDEtMTMgOC42IDE1IDE1IDAgMCAxLTE1LThsLTMwLTUxLjktMTgtMzEuN2ExNiAxNiAwIDAgMSAxMy0yNC4xQTE2IDE2IDAgMCAxIDk0IDg4bDEzLjMgMjMuMnE0LjcgOC40IDkuNiAxNi42YTI1IDI1IDAgMCAwIDguOCA5LjMgMjUgMjUgMCAwIDAgMTIuMiAzLjcgMjUuNiAyNS42IDAgMCAwIDI3LTIyLjhxMC0xLjYuMy0yLjZhMjcgMjcgMCAwIDAtMi43LTEyIDE2IDE2IDAgMCAxIDE1LjgtMjMuMyAxNiAxNiAwIDAgMSAxMS41IDcgMTYgMTYgMCAwIDEgMi41IDYuNXEuNiA1LjctMi4zIDEwLjYiLz48L21hc2s+PC9kZWZzPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTAgMGgyNTZ2MjU2SDB6IiBtYXNrPSJ1cmwoI3ZpdmFsZGktbW9uby1jdXQpIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type VivaldiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Vivaldi, brand colour #EF3939. */
export function VivaldiLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Vivaldi", style, ...props }: VivaldiLogoProps) {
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

export default VivaldiLogo;
