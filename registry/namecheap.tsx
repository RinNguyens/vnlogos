// Namecheap logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNkZTM3MjMiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE3LjI5NSAxNy40ODRjLjIyNy40MDMuNTcuNzI4Ljk4NS45MzEtLjMwOS4xNS0uNjQ3LjIyOS0uOTkuMjMyaC0zLjA2OGEyLjI2IDIuMjYgMCAwIDEtMS45NTctMS4xNDNMNi43MDUgNi41MTFhMi4yNyAyLjI3IDAgMCAwLS45NzQtLjkyMmMuMzA5LS4xNTMuNjUyLS4yMzMuOTk3LS4yMzJoMy4wNWMuODEuMDAzIDEuNTU4LjQzOCAxLjk1OSAxLjE0M3ptLTkuMzI5LTcuMzkyTDYuMjY5IDYuNzU1Yy0uMjA5LS4zOTItLjU4Mi0uNjU3LS45ODQtLjgyOS0uMjA0LjE2NS0uMzkxLjM1LS41MjIuNTgxLS4xODQuMzQ5LTQuMzkxIDguNjQ4LTQuNTY5IDguOTg3YTIuMjQ1IDIuMjQ1IDAgMCAwIDQuMDE2IDEuOTk5em0xNS44NDYtMS41OTNhMi4yNDUgMi4yNDUgMCAwIDAtMS4xNjItMi45NTV2LS4wMDFhMi4yIDIuMiAwIDAgMC0uODkyLS4xODdsLS4wMDMtLjAxMWMtLjgxNiAwLTEuNTY5LjQ0My0xLjk2NSAxLjE1N2wtMy43NDkgNy40MTQgMS42ODkgMy4zMjNjLjIxMy4zOTkuNTkuNjY0Ljk5OC44MzkuMjUyLS4yLjQ3My0uNDQ0LjYwNS0uNzQyeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTcuMyAxNy40OHEuMzUuNjEuOTguOTQtLjQ2LjIyLS45OS4yM2gtMy4wN2EyLjMgMi4zIDAgMCAxLTEuOTUtMS4xNUw2LjcgNi41MWEyLjMgMi4zIDAgMCAwLS45OC0uOTJxLjQ3LS4yMyAxLS4yM2gzLjA1Yy44IDAgMS41Ni40MyAxLjk2IDEuMTR6TTcuOTcgMTAuMWwtMS43LTMuMzNhMiAyIDAgMCAwLS45OC0uODNxLS4zMi4yNC0uNTMuNThMLjIgMTUuNDlhMi4yNSAyLjI1IDAgMCAwIDQuMDIgMnpNMjMuOCA4LjVhMi4yNSAyLjI1IDAgMCAwLTEuMTYtMi45NSAyIDIgMCAwIDAtLjktLjE4di0uMDFjLS44MSAwLTEuNTYuNDQtMS45NiAxLjE1bC0zLjc1IDcuNDIgMS42OSAzLjMyYy4yMS40LjU5LjY2IDEgLjg0YTIgMiAwIDAgMCAuNi0uNzR6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type NamecheapLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Namecheap, brand colour #DE3723. */
export function NamecheapLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Namecheap", style, ...props }: NamecheapLogoProps) {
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

export default NamecheapLogo;
