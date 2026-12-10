// Reddit logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PGNpcmNsZSBjeD0iMTI4IiBjeT0iMTI4IiByPSIxMjgiIGZpbGw9IiNmZjQ1MDAiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMjEzLjE1IDEyOS4yMmMwLTEwLjM3Ni04LjM5MS0xOC42MTctMTguNjE3LTE4LjYxN2ExOC43NCAxOC43NCAwIDAgMC0xMi45NyA1LjE4OWMtMTIuODE4LTkuMTU3LTMwLjM2OC0xNS4xMDctNDkuOS0xNS44N2w4LjU0NC0zOS45ODEgMjcuNzczIDUuOTVjLjMwNyA3LjAyIDYuMTA0IDEyLjY2NyAxMy4yNzggMTIuNjY3IDcuMzI0IDAgMTMuMjc1LTUuOTUgMTMuMjc1LTEzLjI3OCAwLTcuMzI0LTUuOTUtMTMuMjc1LTEzLjI3NS0xMy4yNzUtNS4xODggMC05Ljc2OCAzLjA1Mi0xMS45MDQgNy40NzhsLTMwLjk3Ni02LjU2MmMtLjkxNi0uMTU0LTEuODMyIDAtMi40NDMuNDU4LS43NjMuNDU4LTEuMjIgMS4yMi0xLjM3MSAyLjEzNmwtOS40NjQgNDQuNTU4Yy0xOS44MzcuNjEyLTM3LjY5MiA2LjU2Mi01MC42NjIgMTUuODcyYTE4Ljc0IDE4Ljc0IDAgMCAwLTEyLjk3MS01LjE4OGMtMTAuMzc3IDAtMTguNjE3IDguMzkxLTE4LjYxNyAxOC42MTcgMCA3LjYyOSA0LjU3NyAxNC4wMzcgMTAuOTg4IDE2LjkzOWEzMy42IDMzLjYgMCAwIDAtLjQ1OCA1LjY0NmMwIDI4LjY4NiAzMy40MiA1Mi4wMzYgNzQuNjIxIDUyLjAzNiA0MS4yMDIgMCA3NC42MjItMjMuMTk2IDc0LjYyMi01Mi4wMzZhMzUgMzUgMCAwIDAtLjQ1OC01LjY0NmM2LjQwOC0yLjkwMiAxMC45ODUtOS40NjQgMTAuOTg1LTE3LjA5M004NS4yNzIgMTQyLjQ5NWMwLTcuMzI0IDUuOTUtMTMuMjc1IDEzLjI3OC0xMy4yNzUgNy4zMjQgMCAxMy4yNzUgNS45NSAxMy4yNzUgMTMuMjc1cy01Ljk1IDEzLjI3OC0xMy4yNzUgMTMuMjc4Yy03LjMyNy4xNS0xMy4yNzgtNS45NTMtMTMuMjc4LTEzLjI3OG03NC4zMTcgMzUuMjUxYy05LjE1NiA5LjE1Ny0yNi41NTMgOS43NjgtMzEuNTg4IDkuNzY4LTUuMTg4IDAtMjIuNTg0LS43NjUtMzEuNTktOS43NjgtMS4zNzEtMS4zNzMtMS4zNzEtMy41MSAwLTQuODgzIDEuMzc0LTEuMzcxIDMuNTEtMS4zNzEgNC44ODQgMCA1LjggNS44IDE4LjAwOCA3Ljc4MiAyNi43MDYgNy43ODJzMjEuMDU4LTEuOTgzIDI2LjcwNC03Ljc4MmMxLjM3NC0xLjM3MSAzLjUxLTEuMzcxIDQuODg0IDAgMS4yMiAxLjM3MyAxLjIyIDMuNTEgMCA0Ljg4M20tMi40NDMtMjEuODIyYy03LjMyNSAwLTEzLjI3NS01Ljk1LTEzLjI3NS0xMy4yNzVzNS45NS0xMy4yNzUgMTMuMjc1LTEzLjI3NWM3LjMyNyAwIDEzLjI3NyA1Ljk1IDEzLjI3NyAxMy4yNzUgMCA3LjE3LTUuOTUgMTMuMjc1LTEzLjI3NyAxMy4yNzUiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMEM1LjM3MyAwIDAgNS4zNzMgMCAxMmMwIDMuMzE0IDEuMzQzIDYuMzE0IDMuNTE1IDguNDg1bC0yLjI4NiAyLjI4NkEuNzIuNzIgMCAwIDAgMS43MzggMjRIMTJjNi42MjcgMCAxMi01LjM3MyAxMi0xMlMxOC42MjcgMCAxMiAwbTQuMzg4IDMuMTk5YTEuOTk5IDEuOTk5IDAgMSAxLTEuOTQ3IDIuNDZ2LjAwMmEyLjM3IDIuMzcgMCAwIDAtMi4wMzIgMi4zNDF2LjAwN2MxLjc3Ni4wNjcgMy40LjU2NyA0LjY4NiAxLjM2M2EyLjgwMiAyLjgwMiAwIDEgMSAyLjkwOCA0Ljc1M2MtLjA4OCAzLjI1Ni0zLjYzNyA1Ljg3Ni03Ljk5NyA1Ljg3Ni00LjM2MSAwLTcuOTA1LTIuNjE3LTcuOTk4LTUuODdhMi44IDIuOCAwIDAgMSAxLjE4OS01LjM0Yy42NDUgMCAxLjIzOS4yMTggMS43MTIuNTg1IDEuMjc1LS43OSAyLjg4MS0xLjI5MSA0LjY0LTEuMzY1di0uMDFhMy4yMyAzLjIzIDAgMCAxIDIuODgtMy4yMDcgMiAyIDAgMCAxIDEuOTU5LTEuNTk1bS04LjA4NSA4LjM3NmMtLjc4NCAwLTEuNDU5Ljc4LTEuNTA2IDEuNzk3cy42NCAxLjQyOSAxLjQyNiAxLjQyOSAxLjM3MS0uMzY5IDEuNDE4LTEuMzg1LS41NTMtMS44NDEtMS4zMzgtMS44NDFtNy40MDYgMGMtLjc4NiAwLTEuMzg1LjgyNC0xLjMzOCAxLjg0MXMuNjM0IDEuMzg1IDEuNDE4IDEuMzg1Yy43ODUgMCAxLjQ3My0uNDEzIDEuNDI2LTEuNDI5LS4wNDYtMS4wMTctLjcyMS0xLjc5Ny0xLjUwNi0xLjc5N20tMy43MDMgNC4wMTNjLS45NzQgMC0xLjkwNy4wNDgtMi43Ny4xMzVhLjIyMi4yMjIgMCAwIDAtLjE4My4zMDUgMy4yIDMuMiAwIDAgMCAyLjk1MyAxLjk2NCAzLjIgMy4yIDAgMCAwIDIuOTUzLTEuOTY0LjIyMi4yMjIgMCAwIDAtLjE4NC0uMzA1IDI4IDI4IDAgMCAwLTIuNzY5LS4xMzUiLz48L3N2Zz4K\") center / contain no-repeat";

export type RedditLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Reddit, brand colour #FF4500. */
export function RedditLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Reddit", style, ...props }: RedditLogoProps) {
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

export default RedditLogo;
