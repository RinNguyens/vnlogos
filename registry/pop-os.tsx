// Pop!_OS logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM0OGI5YzciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDBDNS4zNzIgMCAwIDUuMzczIDAgMTJjMCA2LjYyOCA1LjM3MiAxMiAxMiAxMiA2LjYyNyAwIDEyLTUuMzcyIDEyLTEyIDAtNi42MjctNS4zNzMtMTItMTItMTJNOS42NCAyLjkxOGMxLjA5MS0uMDI2IDEuNTQ4LjIyOSAyLjE4Mi42MzVhNC40NiA0LjQ2IDAgMCAxIDEuOTAyIDIuNzY0Yy4yNTQgMS4xNDEuMTc4IDIuMDI5LS4xMjcgMi42NjR2LjA1Yy0uNjA5IDEuMjk0LTEuNjIyIDIuMzM1LTMuMDQzIDIuODQybDEuMjE3IDMuMTcyYy4yMjguNTgzLjQzMiAxLjE5Mi4yNTQgMS43NS0uMTc3LjU1OC0uOTg5LjczNi0xLjU3Mi4xMjctMS4xMTYtMS4xOTItNC44NzEtOC43MDItNS4xNS05LjI2cy0uNTg0LTEuMDE2LS41ODQtMS41NzRjLjAyNi0uODM3IDEuMzE4LTEuNyAxLjk1My0yLjEzMS42MzQtLjQzMSAxLjg3Ny0xLjAxNCAyLjk2OC0xLjAzOW0tLjk5NiAyLjMxMWMtLjc4OS4wMjItLjM1OCAxLjY2OS0uMTk3IDIuMTI5LjE3OC41MDcuNjYxIDEuNTcyIDEuMTkzIDIuMTA1LjEyNy4xMjcuMjU0LjIyOS40MDcuMjU0LjE1Mi4wMjcuNDU3LS4xMjcuNTg0LS4zM2EuOTMuOTMgMCAwIDAgLjE1LS41NTkgMy4yIDMuMiAwIDAgMC0uMDQ5LTEuMjE2Yy0uMjI4LS43ODctLjcxMS0xLjU0OC0xLjM0Ni0yLjA1NS0uMTI3LS4xMDItLjI3OS0uMjI5LS40NTctLjI3OWEuOS45IDAgMCAwLS4yODUtLjA0OW04LjQxNCAyLjAyN2EyLjI4IDIuMjggMCAwIDEgMS41ODguNjM2Yy4zMDUuMjc5LjMzLjU4Mi4yMjkuOTYzLS4xMDIuMzgtLjQ1NyAxLjE5NC0uNzM2IDEuNzc3bC0uNzA5IDEuMzQ0Yy0xLjM3IDIuNDM1LTEuNjQ5IDIuNjg5LTIuMDMgMi41MzctLjQ1Ni0uMTc4LS4zMDQtMi42MTQuMTI3LTUuNTgyLjEyNy0uODEyLjMyOS0xLjIxNy41NTctMS40Mi4xNzEtLjE1Mi42LS4yNDguOTc1LS4yNTR6bS0xLjg1OSA4LjMzMmMuNTU0LjAxMS43ODkuNy42NTYgMS4yMzJhLjg2Ljg2IDAgMCAxLS4zNzkuNTU5Yy0uMjAzLjEyNy0uNjg1LjEyNy0uOTY1LS4xMDItLjI3OC0uMjI4LS4zMy0uNjA5LS4yNTQtLjkxNC4wNzYtLjMwNC4zMzEtLjYzNS42ODYtLjczNmEuOC44IDAgMCAxIC4yNTYtLjAzOW0tOC42MDQgMi44MDVoMTAuODA5Yy41MiAwIC45MzguNDE5LjkzOC45Mzl2LjA3NGMwIC41Mi0uNDE4Ljk0LS45MzguOTRINi41OTVhLjkzNi45MzYgMCAwIDEtLjkzNy0uOTR2LS4wNzRjMC0uNTIuNDE3LS45MzkuOTM3LS45MzkiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMEM1LjM3MiAwIDAgNS4zNzMgMCAxMmMwIDYuNjI4IDUuMzcyIDEyIDEyIDEyIDYuNjI3IDAgMTItNS4zNzIgMTItMTIgMC02LjYyNy01LjM3My0xMi0xMi0xMk05LjY0IDIuOTE4YzEuMDkxLS4wMjYgMS41NDguMjI5IDIuMTgyLjYzNWE0LjQ2IDQuNDYgMCAwIDEgMS45MDIgMi43NjRjLjI1NCAxLjE0MS4xNzggMi4wMjktLjEyNyAyLjY2NHYuMDVjLS42MDkgMS4yOTQtMS42MjIgMi4zMzUtMy4wNDMgMi44NDJsMS4yMTcgMy4xNzJjLjIyOC41ODMuNDMyIDEuMTkyLjI1NCAxLjc1LS4xNzcuNTU4LS45ODkuNzM2LTEuNTcyLjEyNy0xLjExNi0xLjE5Mi00Ljg3MS04LjcwMi01LjE1LTkuMjZzLS41ODQtMS4wMTYtLjU4NC0xLjU3NGMuMDI2LS44MzcgMS4zMTgtMS43IDEuOTUzLTIuMTMxLjYzNC0uNDMxIDEuODc3LTEuMDE0IDIuOTY4LTEuMDM5bS0uOTk2IDIuMzExYy0uNzg5LjAyMi0uMzU4IDEuNjY5LS4xOTcgMi4xMjkuMTc4LjUwNy42NjEgMS41NzIgMS4xOTMgMi4xMDUuMTI3LjEyNy4yNTQuMjI5LjQwNy4yNTQuMTUyLjAyNy40NTctLjEyNy41ODQtLjMzYS45My45MyAwIDAgMCAuMTUtLjU1OSAzLjIgMy4yIDAgMCAwLS4wNDktMS4yMTZjLS4yMjgtLjc4Ny0uNzExLTEuNTQ4LTEuMzQ2LTIuMDU1LS4xMjctLjEwMi0uMjc5LS4yMjktLjQ1Ny0uMjc5YS45LjkgMCAwIDAtLjI4NS0uMDQ5bTguNDE0IDIuMDI3YTIuMjggMi4yOCAwIDAgMSAxLjU4OC42MzZjLjMwNS4yNzkuMzMuNTgyLjIyOS45NjMtLjEwMi4zOC0uNDU3IDEuMTk0LS43MzYgMS43NzdsLS43MDkgMS4zNDRjLTEuMzcgMi40MzUtMS42NDkgMi42ODktMi4wMyAyLjUzNy0uNDU2LS4xNzgtLjMwNC0yLjYxNC4xMjctNS41ODIuMTI3LS44MTIuMzI5LTEuMjE3LjU1Ny0xLjQyLjE3MS0uMTUyLjYtLjI0OC45NzUtLjI1NHptLTEuODU5IDguMzMyYy41NTQuMDExLjc4OS43LjY1NiAxLjIzMmEuODYuODYgMCAwIDEtLjM3OS41NTljLS4yMDMuMTI3LS42ODUuMTI3LS45NjUtLjEwMi0uMjc4LS4yMjgtLjMzLS42MDktLjI1NC0uOTE0LjA3Ni0uMzA0LjMzMS0uNjM1LjY4Ni0uNzM2YS44LjggMCAwIDEgLjI1Ni0uMDM5bS04LjYwNCAyLjgwNWgxMC44MDljLjUyIDAgLjkzOC40MTkuOTM4LjkzOXYuMDc0YzAgLjUyLS40MTguOTQtLjkzOC45NEg2LjU5NWEuOTM2LjkzNiAwIDAgMS0uOTM3LS45NHYtLjA3NGMwLS41Mi40MTctLjkzOS45MzctLjkzOSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type PopOsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Pop!_OS, brand colour #48B9C7. */
export function PopOsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Pop!_OS", style, ...props }: PopOsLogoProps) {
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

export default PopOsLogo;
