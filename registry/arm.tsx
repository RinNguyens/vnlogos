// Arm logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMDkxYmQiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTUuNDE5IDguNTM0aDEuNjE0djYuOTExSDUuNDE5di0uNzJjLS43MS44MjItMS41NzMuOTMzLTIuMDcuOTMzQzEuMjE4IDE1LjY1OCAwIDEzLjg4MiAwIDExLjk4NWMwLTIuMjUzIDEuNTQyLTMuNjMzIDMuMzctMy42MzMuNTA3IDAgMS40LjEzMiAyLjA0OS45ODR6bS0zLjc2NSAzLjQ5MWMwIDEuMTk4Ljc1MSAyLjIwMiAxLjkxOCAyLjIwMiAxLjAxNSAwIDEuOTU5LS43NCAxLjk1OS0yLjE4MSAwLTEuNTEyLS45MzQtMi4yMzMtMS45NTktMi4yMzMtMS4xNjctLjAxLTEuOTE4Ljk3NC0xLjkxOCAyLjIxMm03LjI5Ny0zLjQ5aDEuNjEzdi42MThhMyAzIDAgMCAxIC42Ny0uNTc4Yy4zMTQtLjE4My42MTktLjIzMy45ODQtLjIzMy4zOTYgMCAuODIyLjA2IDEuMjY5LjMyNGwtLjY2IDEuNDYyYTEuNDMgMS40MyAwIDAgMC0uODIyLS4yNDRjLS4zNDUgMC0uNjkuMDUtMS4wMDUuMzc2LS40NDYuNDc3LS40NDYgMS4xMzYtLjQ0NiAxLjU5M3YzLjU4Mkg4Ljk0em01LjU2IDBoMS42MTR2LjYzOWMuNTM4LS42NiAxLjE3Ny0uODIyIDEuNzA1LS44MjIuNzIgMCAxLjQuMzQ1IDEuNzg2IDEuMDE1LjU3OS0uODIyIDEuNDQxLTEuMDE1IDIuMDUtMS4wMTUuODQyIDAgMS41NzMuMzk2IDEuOTY5IDEuMDg2LjEzMi4yMzMuMzY1Ljc0LjM2NSAxLjc0NXY0LjI3MmgtMS42MTRWMTEuNjVjMC0uNzcxLS4wOC0xLjA4Ni0uMTUyLTEuMjI4LS4xMDEtLjI2NC0uMzQ1LS42MDktLjkyMy0uNjA5LS4zOTYgMC0uNzQxLjIxMy0uOTU0LjUwOC0uMjg0LjM5NS0uMzE1Ljk4NC0uMzE1IDEuNTcydjMuNTYySDE4LjQzVjExLjY1YzAtLjc3MS0uMDgxLTEuMDg2LS4xNTItMS4yMjgtLjEwMi0uMjY0LS4zNDUtLjYwOS0uOTI0LS42MDktLjM5NiAwLS43NC4yMTMtLjk1NC41MDgtLjI4NC4zOTUtLjMxNC45ODQtLjMxNCAxLjU3MnYzLjU2MmgtMS41NzN6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNS40MTkgOC41MzRoMS42MTR2Ni45MTFINS40MTl2LS43MmMtLjcxLjgyMi0xLjU3My45MzMtMi4wNy45MzNDMS4yMTggMTUuNjU4IDAgMTMuODgyIDAgMTEuOTg1YzAtMi4yNTMgMS41NDItMy42MzMgMy4zNy0zLjYzMy41MDcgMCAxLjQuMTMyIDIuMDQ5Ljk4NHptLTMuNzY1IDMuNDkxYzAgMS4xOTguNzUxIDIuMjAyIDEuOTE4IDIuMjAyIDEuMDE1IDAgMS45NTktLjc0IDEuOTU5LTIuMTgxIDAtMS41MTItLjkzNC0yLjIzMy0xLjk1OS0yLjIzMy0xLjE2Ny0uMDEtMS45MTguOTc0LTEuOTE4IDIuMjEybTcuMjk3LTMuNDloMS42MTN2LjYxOGEzIDMgMCAwIDEgLjY3LS41NzhjLjMxNC0uMTgzLjYxOS0uMjMzLjk4NC0uMjMzLjM5NiAwIC44MjIuMDYgMS4yNjkuMzI0bC0uNjYgMS40NjJhMS40MyAxLjQzIDAgMCAwLS44MjItLjI0NGMtLjM0NSAwLS42OS4wNS0xLjAwNS4zNzYtLjQ0Ni40NzctLjQ0NiAxLjEzNi0uNDQ2IDEuNTkzdjMuNTgySDguOTR6bTUuNTYgMGgxLjYxNHYuNjM5Yy41MzgtLjY2IDEuMTc3LS44MjIgMS43MDUtLjgyMi43MiAwIDEuNC4zNDUgMS43ODYgMS4wMTUuNTc5LS44MjIgMS40NDEtMS4wMTUgMi4wNS0xLjAxNS44NDIgMCAxLjU3My4zOTYgMS45NjkgMS4wODYuMTMyLjIzMy4zNjUuNzQuMzY1IDEuNzQ1djQuMjcyaC0xLjYxNFYxMS42NWMwLS43NzEtLjA4LTEuMDg2LS4xNTItMS4yMjgtLjEwMS0uMjY0LS4zNDUtLjYwOS0uOTIzLS42MDktLjM5NiAwLS43NDEuMjEzLS45NTQuNTA4LS4yODQuMzk1LS4zMTUuOTg0LS4zMTUgMS41NzJ2My41NjJIMTguNDNWMTEuNjVjMC0uNzcxLS4wODEtMS4wODYtLjE1Mi0xLjIyOC0uMTAyLS4yNjQtLjM0NS0uNjA5LS45MjQtLjYwOS0uMzk2IDAtLjc0LjIxMy0uOTU0LjUwOC0uMjg0LjM5NS0uMzE0Ljk4NC0uMzE0IDEuNTcydjMuNTYyaC0xLjU3M3oiLz48L3N2Zz4K\") center / contain no-repeat";

export type ArmLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Arm, brand colour #0091BD. */
export function ArmLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Arm", style, ...props }: ArmLogoProps) {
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

export default ArmLogo;
