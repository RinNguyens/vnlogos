// Portainer logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxM2JlZjkiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyLjUwNCAwdjEuMDIzbC0uMDEtLjAxNS02LjEwNiAzLjUyNkgzLjQxN3YuNzUxaDUuMzU5djMuNjM4aDEuOTQyVjUuMjg0aDEuNzg2VjE1LjdjLjAyNyAwIC41NC0uMDEuNzUxLjA5MVY1LjI4NWguNTMxdjEwLjYwOGMuMjkzLjE0Ny41NS4zMTIuNzUxLjU0VjUuMjg2aDYuMDQ2di0uNzVoLTEuMjY3bC02LjA2MS0zLjVWMHptMCAxLjg3djIuNjY0SDcuODg5em0uNzUxLjAzMSA0LjU2IDIuNjMzaC00LjU2ek05LjE0MiA1LjI4NWgxLjIxdjEuNjg2aC0xLjIxem0tNC43MzYgMi43M3YxLjk1MWgxLjk0MnYtMS45NXptMi4xOSAwdjEuOTUxaDEuOTQxdi0xLjk1em0tMi4xOSAyLjE3MXYxLjk1MWgxLjk0MnYtMS45NXptMi4xOSAwdjEuOTUxaDEuOTQxdi0xLjk1em0yLjE4IDB2MS45NTFoMS45NDJ2LTEuOTV6TTQuMzYgMTIuNDNhMy43MyAzLjczIDAgMCAwLS40OTQgMS44NTFjMCAxLjIyNy42MDQgMi4zMDggMS41MiAyLjk4Ni4yMzktLjA2NC40NzctLjEuNzI0LS4xMS4xIDAgLjE2NS4wMS4yNjYuMDE5LjI4NC0xLjE5MSAxLjM4My0xLjk4OCAyLjY2NS0xLjk4OC43MjQgMCAxLjQzOC4yMDEgMS45MjQuNjY4LjIyOS0uNDc2LjMwMi0xLjAwNy4zMDItMS41NzUgMC0uNjUtLjE2NS0xLjI5Mi0uNDk0LTEuODV6bTQuODI4IDMuMTZjLTEuMjEgMC0yLjIyNi44NDQtMi40OTIgMS45N2ExIDEgMCAwIDAtLjI3NS0uMDA5IDIuNTYgMi41NiAwIDAgMC0yLjU2NCAyLjU1NiAyLjU2NSAyLjU2NSAwIDAgMCAzLjA5NiAyLjVBMi41OCAyLjU4IDAgMCAwIDkuMjMzIDI0Yy44NjIgMCAxLjYyMi0uNDMgMi4wOS0xLjA4MWEyLjU1NyAyLjU1NyAwIDAgMCA0LjE4Ni0xLjk3YzAtLjU2Ny0uMTkzLTEuMDk5LS41MDQtMS41MmEyLjU1NyAyLjU1NyAwIDAgMC0zLjg2Ni0yLjk0IDIuNTcgMi41NyAwIDAgMC0xLjk1MS0uODk4eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuNSAwdjEuMDItLjAxTDYuMzggNC41M0gzLjQydi43NWg1LjM2djMuNjRoMS45NFY1LjI4aDEuNzhWMTUuN2MuMDMgMCAuNTQtLjAxLjc1LjFWNS4yOGguNTR2MTAuNnEuNDQuMjIuNzUuNTRWNS4zaDYuMDR2LS43NWgtMS4yNmwtNi4wNy0zLjVWMHptMCAxLjg3djIuNjZINy45em0uNzUuMDMgNC41NiAyLjYzaC00LjU2em0tNC4xIDMuNGgxLjJ2MS42OGgtMS4yek00LjQgOC4wMnYxLjk1aDEuOTRWOC4wMnptMi4xOSAwdjEuOTVoMS45NFY4LjAyem0tMi4yIDIuMTd2MS45NWgxLjk1di0xLjk1em0yLjIgMHYxLjk1aDEuOTR2LTEuOTV6bTIuMTggMHYxLjk1aDEuOTR2LTEuOTV6bS00LjQyIDIuMjRhNCA0IDAgMCAwLS41IDEuODVjMCAxLjIzLjYxIDIuMyAxLjUzIDIuOTlxLjM1LS4xLjcyLS4xMWwuMjcuMDJhMi43IDIuNyAwIDAgMSAyLjY2LTJjLjczIDAgMS40NC4yIDEuOTMuNjhxLjMyLS43Mi4zLTEuNThjMC0uNjUtLjE3LTEuMy0uNS0xLjg1em00LjgzIDMuMTZjLTEuMjEgMC0yLjIzLjg0LTIuNSAxLjk3aC0uMjdhMi41NiAyLjU2IDAgMCAwLTIuNTYgMi41NSAyLjU3IDIuNTcgMCAwIDAgMy4xIDIuNUEyLjYgMi42IDAgMCAwIDkuMjIgMjRjLjg3IDAgMS42My0uNDMgMi4xLTEuMDhhMi41NiAyLjU2IDAgMCAwIDQuMTgtMS45N2MwLS41Ny0uMi0xLjEtLjUtMS41MmEyLjU2IDIuNTYgMCAwIDAtMy44Ny0yLjk0IDIuNiAyLjYgMCAwIDAtMS45NS0uOSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type PortainerLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Portainer, brand colour #13BEF9. */
export function PortainerLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Portainer", style, ...props }: PortainerLogoProps) {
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

export default PortainerLogo;
