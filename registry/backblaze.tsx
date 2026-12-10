// Backblaze logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNlMjFlMjkiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTkuMzEgMGMuNjUzIDEuMzUgMS41NjcgNC4wODItMS4zODggNy4xNzQtMS44MSAxLjg4LTMuMDc4IDMuODQ5LTIuMzUgNi4wNjUuMzY1IDEuMTAzIDEuMTg3IDIuNTA3IDIuODg3IDIuNzg1LjYxLjEgMS4zNDMgMCAxLjc0LS4xNCAyLjQ1NC0uODU1IDIuMDk4LTMuNDE1IDEuNTU1LTUuMDQ4LS4wNy0uMjEzLS4xOTEtLjczMy0uMjM2LS45MjQtLjM3My0xLjYwMi43NzYtMi42NTYgMS4xMjktMy44MDRxLjA0My0uMTM4LjA3LS4yNzIuMDYyLS4zMTUuMDc4LS42MzhjMC0xLjgyNy0uOTg4LTIuNjMtMS43NzUtMy42QzEwLjE4LjU2NCA5LjMxIDAgOS4zMSAwbTYuMjc2IDYuMDE4cy0uNzA5LjMzNi0xLjIxOS44ODNjLS40NDUuNDgyLS44NjMuODc5LTEuMjk0IDEuODU5cS0uMDQxLjIxLS4wNzUuNDM4Yy0uMjMyIDEuNjQxIDEuMTQ4IDMuMTQ0LjcxOSA1LjE4OS0uMTEyLjUzNS0uMzU1LjcxMi0uNzgxIDEuNjM3LS41MSAxLjEwNi0uMzgzIDIuNTg4LjM2IDMuNTI5LjY3Mi44NDkgMS44NzggMS4yMzIgMy4wNTIuOTUgMi4xMDYtLjUwNSAzLjA2NS0yLjI4MyAyLjg5Ni00LjI4Ni0uMTMxLTEuNTgtLjgxNS0yLjc1My0yLjc1NC00Ljk2LS45Ni0xLjA5My0xLjYwNy0yLjQxLTEuNTYyLTMuNDA3LjEzNy0xLjIwNy42NTgtMS44MzIuNjU4LTEuODMyTTQuODkzIDE1LjE5NGMtLjAyMi4wMTQtLjA0NC4wNjEtLjA1OS4xNmwtLjAwNi4wMnYuMDFjLS4xMTQuNTQtLjE2NSAxLjgyMi4xMTYgMi45NjguMzUzIDEuNDQzIDEuNDE3IDMuOTAyIDQuNDEyIDUuMTI5IDIuNTE4IDEuMDM0IDUuNzE4LjU0MSA3Ljg1LTEuNjI3LjUyOS0uNTQzLjQwNy0uNDktLjQ4OS0uMjAxdi0uMDAyYy0xLjExMi4zNTYtMy41MTguNTQ2LTQuNzY4LTEtMS41MjMtMS44ODUtLjQzLTMuMzYzLTEuMzU3LTMuMTUtMy42MTYuODM0LTUuMjY3LTEuNDY2LTUuNTQ3LTIuMTAyLS4wMDItLjAwMi0uMDg2LS4yNDktLjE1Mi0uMjA1Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNOS4zMSAwYy42NTMgMS4zNSAxLjU2NyA0LjA4Mi0xLjM4OCA3LjE3NC0xLjgxIDEuODgtMy4wNzggMy44NDktMi4zNSA2LjA2NS4zNjUgMS4xMDMgMS4xODcgMi41MDcgMi44ODcgMi43ODUuNjEuMSAxLjM0MyAwIDEuNzQtLjE0IDIuNDU0LS44NTUgMi4wOTgtMy40MTUgMS41NTUtNS4wNDgtLjA3LS4yMTMtLjE5MS0uNzMzLS4yMzYtLjkyNC0uMzczLTEuNjAyLjc3Ni0yLjY1NiAxLjEyOS0zLjgwNHEuMDQzLS4xMzguMDctLjI3Mi4wNjItLjMxNS4wNzgtLjYzOGMwLTEuODI3LS45ODgtMi42My0xLjc3NS0zLjZDMTAuMTguNTY0IDkuMzEgMCA5LjMxIDBtNi4yNzYgNi4wMThzLS43MDkuMzM2LTEuMjE5Ljg4M2MtLjQ0NS40ODItLjg2My44NzktMS4yOTQgMS44NTlxLS4wNDEuMjEtLjA3NS40MzhjLS4yMzIgMS42NDEgMS4xNDggMy4xNDQuNzE5IDUuMTg5LS4xMTIuNTM1LS4zNTUuNzEyLS43ODEgMS42MzctLjUxIDEuMTA2LS4zODMgMi41ODguMzYgMy41MjkuNjcyLjg0OSAxLjg3OCAxLjIzMiAzLjA1Mi45NSAyLjEwNi0uNTA1IDMuMDY1LTIuMjgzIDIuODk2LTQuMjg2LS4xMzEtMS41OC0uODE1LTIuNzUzLTIuNzU0LTQuOTYtLjk2LTEuMDkzLTEuNjA3LTIuNDEtMS41NjItMy40MDcuMTM3LTEuMjA3LjY1OC0xLjgzMi42NTgtMS44MzJNNC44OTMgMTUuMTk0Yy0uMDIyLjAxNC0uMDQ0LjA2MS0uMDU5LjE2bC0uMDA2LjAydi4wMWMtLjExNC41NC0uMTY1IDEuODIyLjExNiAyLjk2OC4zNTMgMS40NDMgMS40MTcgMy45MDIgNC40MTIgNS4xMjkgMi41MTggMS4wMzQgNS43MTguNTQxIDcuODUtMS42MjcuNTI5LS41NDMuNDA3LS40OS0uNDg5LS4yMDF2LS4wMDJjLTEuMTEyLjM1Ni0zLjUxOC41NDYtNC43NjgtMS0xLjUyMy0xLjg4NS0uNDMtMy4zNjMtMS4zNTctMy4xNS0zLjYxNi44MzQtNS4yNjctMS40NjYtNS41NDctMi4xMDItLjAwMi0uMDAyLS4wODYtLjI0OS0uMTUyLS4yMDUiLz48L3N2Zz4K\") center / contain no-repeat";

export type BackblazeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Backblaze, brand colour #E21E29. */
export function BackblazeLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Backblaze", style, ...props }: BackblazeLogoProps) {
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

export default BackblazeLogo;
