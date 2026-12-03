// Ionic logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iIzM4ODBmZiIgZD0iTTEyOC4xNTIuMDAxYzIwLjc3NyAwIDQwLjM0IDQuODU0IDU4LjY5MiAxNC4yNTdsMi40MjYgMS4yMTQtMi4xMjMgMS42NjhjLTUuMTU2IDQuMDk1LTkuMjUxIDkuNDAzLTExLjgzIDE1LjQ2OWwtLjc1OCAxLjY2OC0xLjUxNi0uNzU4Yy0xNC4xMDUtNi42NzMtMjkuMTE5LTEwLjE2MS00NC43NC0xMC4xNjEtNTcuNzgyIDAtMTA0LjY0NCA0Ny4wMTQtMTA0LjY0NCAxMDQuNjQ0czQ2LjcxIDEwNC42NDUgMTA0LjQ5MyAxMDQuNjQ1IDEwNC42NDQtNDcuMDE0IDEwNC42NDQtMTA0LjY0NWMwLTEzLjgtMi41NzgtMjcuMjk4LTguMDM4LTQwLjAzOEwyMjQgODYuMjk2bDEuNjY4LS43NThjNi4yMTgtMi4yNzUgMTEuNjc4LTYuMDY2IDE2LjA3Ni0xMC45MmwxLjY2OC0yLjEyMyAxLjA2MiAyLjQyN0MyNTIuMjA5IDkxLjc1NiAyNTYgMTA5LjY1MiAyNTYgMTI3LjY5OWMwIDcwLjUyMS01Ny40NzkgMTI4LTEyOCAxMjhTMCAxOTguMjIgMCAxMjcuNyA1Ny40NzktLjMgMTI4LjE1Mi4wMDFtMCA2OS43NjRjMzIgMCA1OC4yMzcgMjYuMDg2IDU4LjM4OCA1OC4zODkgMCAzMi4zMDMtMjYuMDg1IDU4LjM4OS01OC4zODggNTguMzg5LTMyLjMwNCAwLTU4LjM4OS0yNi4wODYtNTguMzg5LTU4LjM4OVM5NiA2OS43NjUgMTI4LjE1MiA2OS43NjVtODMuNTY0LTQ4LjIyN2MxNC43NDEgMCAyNi42OTIgMTEuOTUgMjYuNjkyIDI2LjY5MiAwIDE0Ljc0MS0xMS45NSAyNi42OTItMjYuNjkyIDI2LjY5MnMtMjYuNjkyLTExLjk1LTI2LjY5Mi0yNi42OTIgMTEuOTUtMjYuNjkyIDI2LjY5Mi0yNi42OTIiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMjIuOTIyIDcuMDI3LS4xMDMtLjIzLS4xNjkuMTg4Yy0uNDA4LjQ2NC0uOTI4LjgyLTEuNTA1IDEuMDM2bC0uMTU5LjA2MS4wNjYuMTU1YTkuNyA5LjcgMCAwIDEgLjc1IDMuNzU5YzAgNS40MDUtNC4zOTcgOS44MDYtOS44MDYgOS44MDZTMi4xOTQgMTcuNDA1IDIuMTk0IDEyIDYuNTk2IDIuMTk0IDEyIDIuMTk0YzEuNDY3IDAgMi44ODMuMzE5IDQuMi45NDdsLjE1NS4wNzUuMDY2LS4xNTVhMy44IDMuOCAwIDAgMSAxLjEwNi0xLjQ1M2wuMTk3LS4xNTktLjIyNS0uMTE3QTExLjkgMTEuOSAwIDAgMCAxMi4wMDEuMDAxYy02LjYxOSAwLTEyIDUuMzgxLTEyIDEyczUuMzgxIDEyIDEyIDEyIDEyLTUuMzgxIDEyLTEyYzAtMS43My0uMzYxLTMuNDAzLTEuMDc4LTQuOTczek0xMiA2LjUzQTUuNDc2IDUuNDc2IDAgMCAwIDYuNTMgMTIgNS40NzYgNS40NzYgMCAwIDAgMTIgMTcuNDcgNS40NzYgNS40NzYgMCAwIDAgMTcuNDcgMTIgNS40OCA1LjQ4IDAgMCAwIDEyIDYuNTNtMTAuMzQ1LTIuMDA3YTIuNDk0IDIuNDk0IDAgMSAxLTQuOTg4IDAgMi40OTQgMi40OTQgMCAwIDEgNC45ODggMCIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type IonicLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Ionic, brand colour #3880FF. */
export function IonicLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Ionic", style, ...props }: IonicLogoProps) {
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

export default IonicLogo;
