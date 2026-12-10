// Portainer logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxM2JlZjkiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyLjUwNCAwdjEuMDIzbC0uMDEtLjAxNS02LjEwNiAzLjUyNkgzLjQxN3YuNzUxaDUuMzU5djMuNjM4aDEuOTQyVjUuMjg0aDEuNzg2VjE1LjdjLjAyNyAwIC41NC0uMDEuNzUxLjA5MVY1LjI4NWguNTMxdjEwLjYwOGMuMjkzLjE0Ny41NS4zMTIuNzUxLjU0VjUuMjg2aDYuMDQ2di0uNzVoLTEuMjY3bC02LjA2MS0zLjVWMHptMCAxLjg3djIuNjY0SDcuODg5em0uNzUxLjAzMSA0LjU2IDIuNjMzaC00LjU2ek05LjE0MiA1LjI4NWgxLjIxdjEuNjg2aC0xLjIxem0tNC43MzYgMi43M3YxLjk1MWgxLjk0MnYtMS45NXptMi4xOSAwdjEuOTUxaDEuOTQxdi0xLjk1em0tMi4xOSAyLjE3MXYxLjk1MWgxLjk0MnYtMS45NXptMi4xOSAwdjEuOTUxaDEuOTQxdi0xLjk1em0yLjE4IDB2MS45NTFoMS45NDJ2LTEuOTV6TTQuMzYgMTIuNDNhMy43MyAzLjczIDAgMCAwLS40OTQgMS44NTFjMCAxLjIyNy42MDQgMi4zMDggMS41MiAyLjk4Ni4yMzktLjA2NC40NzctLjEuNzI0LS4xMS4xIDAgLjE2NS4wMS4yNjYuMDE5LjI4NC0xLjE5MSAxLjM4My0xLjk4OCAyLjY2NS0xLjk4OC43MjQgMCAxLjQzOC4yMDEgMS45MjQuNjY4LjIyOS0uNDc2LjMwMi0xLjAwNy4zMDItMS41NzUgMC0uNjUtLjE2NS0xLjI5Mi0uNDk0LTEuODV6bTQuODI4IDMuMTZjLTEuMjEgMC0yLjIyNi44NDQtMi40OTIgMS45N2ExIDEgMCAwIDAtLjI3NS0uMDA5IDIuNTYgMi41NiAwIDAgMC0yLjU2NCAyLjU1NiAyLjU2NSAyLjU2NSAwIDAgMCAzLjA5NiAyLjVBMi41OCAyLjU4IDAgMCAwIDkuMjMzIDI0Yy44NjIgMCAxLjYyMi0uNDMgMi4wOS0xLjA4MWEyLjU1NyAyLjU1NyAwIDAgMCA0LjE4Ni0xLjk3YzAtLjU2Ny0uMTkzLTEuMDk5LS41MDQtMS41MmEyLjU1NyAyLjU1NyAwIDAgMC0zLjg2Ni0yLjk0IDIuNTcgMi41NyAwIDAgMC0xLjk1MS0uODk4eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuNTA0IDB2MS4wMjNsLS4wMS0uMDE1LTYuMTA2IDMuNTI2SDMuNDE3di43NTFoNS4zNTl2My42MzhoMS45NDJWNS4yODRoMS43ODZWMTUuN2MuMDI3IDAgLjU0LS4wMS43NTEuMDkxVjUuMjg1aC41MzF2MTAuNjA4Yy4yOTMuMTQ3LjU1LjMxMi43NTEuNTRWNS4yODZoNi4wNDZ2LS43NWgtMS4yNjdsLTYuMDYxLTMuNVYwem0wIDEuODd2Mi42NjRINy44ODl6bS43NTEuMDMxIDQuNTYgMi42MzNoLTQuNTZ6TTkuMTQyIDUuMjg1aDEuMjF2MS42ODZoLTEuMjF6bS00LjczNiAyLjczdjEuOTUxaDEuOTQydi0xLjk1em0yLjE5IDB2MS45NTFoMS45NDF2LTEuOTV6bS0yLjE5IDIuMTcxdjEuOTUxaDEuOTQydi0xLjk1em0yLjE5IDB2MS45NTFoMS45NDF2LTEuOTV6bTIuMTggMHYxLjk1MWgxLjk0MnYtMS45NXpNNC4zNiAxMi40M2EzLjczIDMuNzMgMCAwIDAtLjQ5NCAxLjg1MWMwIDEuMjI3LjYwNCAyLjMwOCAxLjUyIDIuOTg2LjIzOS0uMDY0LjQ3Ny0uMS43MjQtLjExLjEgMCAuMTY1LjAxLjI2Ni4wMTkuMjg0LTEuMTkxIDEuMzgzLTEuOTg4IDIuNjY1LTEuOTg4LjcyNCAwIDEuNDM4LjIwMSAxLjkyNC42NjguMjI5LS40NzYuMzAyLTEuMDA3LjMwMi0xLjU3NSAwLS42NS0uMTY1LTEuMjkyLS40OTQtMS44NXptNC44MjggMy4xNmMtMS4yMSAwLTIuMjI2Ljg0NC0yLjQ5MiAxLjk3YTEgMSAwIDAgMC0uMjc1LS4wMDkgMi41NiAyLjU2IDAgMCAwLTIuNTY0IDIuNTU2IDIuNTY1IDIuNTY1IDAgMCAwIDMuMDk2IDIuNUEyLjU4IDIuNTggMCAwIDAgOS4yMzMgMjRjLjg2MiAwIDEuNjIyLS40MyAyLjA5LTEuMDgxYTIuNTU3IDIuNTU3IDAgMCAwIDQuMTg2LTEuOTdjMC0uNTY3LS4xOTMtMS4wOTktLjUwNC0xLjUyYTIuNTU3IDIuNTU3IDAgMCAwLTMuODY2LTIuOTQgMi41NyAyLjU3IDAgMCAwLTEuOTUxLS44OTh6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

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
