// Arm logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMDkxYmQiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTUuNDIgOC41M2gxLjYxdjYuOTJINS40MnYtLjcyYy0uNzEuODItMS41Ny45My0yLjA3LjkzLTIuMTMgMC0zLjM1LTEuNzgtMy4zNS0zLjY4IDAtMi4yNSAxLjU0LTMuNjMgMy4zNy0zLjYzLjUgMCAxLjQuMTMgMi4wNS45OXptLTMuNzcgMy41YzAgMS4yLjc1IDIuMiAxLjkyIDIuMiAxLjAyIDAgMS45Ni0uNzQgMS45Ni0yLjE4IDAtMS41Mi0uOTMtMi4yNC0xLjk2LTIuMjQtMS4xNyAwLTEuOTIuOTgtMS45MiAyLjIxbTcuMy0zLjQ5aDEuNjF2LjYyYTMgMyAwIDAgMSAuNjctLjU4Yy4zMi0uMTguNjItLjIzLjk5LS4yMy40IDAgLjgyLjA2IDEuMjcuMzNsLS42NiAxLjQ2YTEuNCAxLjQgMCAwIDAtLjgzLS4yNWMtLjM0IDAtLjY5LjA1LTEgLjM4LS40NS40OC0uNDUgMS4xNC0uNDUgMS42djMuNTdIOC45NHptNS41NiAwaDEuNjF2LjY0YTIuMSAyLjEgMCAwIDEgMS43MS0uODJjLjcyIDAgMS40LjM1IDEuNzkgMS4wMmEyLjQgMi40IDAgMCAxIDIuMDUtMS4wMmMuODQgMCAxLjU3LjQgMS45NiAxLjA5LjE0LjIzLjM3Ljc0LjM3IDEuNzR2NC4yOGgtMS42MXYtMy44MWEzIDMgMCAwIDAtLjE2LTEuMjMuOS45IDAgMCAwLS45Mi0uNmMtLjQgMC0uNzQuMi0uOTUuNS0uMjkuNC0uMzIuOTktLjMyIDEuNTd2My41N2gtMS42MXYtMy44MWMwLS43Ny0uMDgtMS4wOS0uMTUtMS4yM2EuOS45IDAgMCAwLS45My0uNmMtLjQgMC0uNzQuMi0uOTUuNS0uMjguNC0uMzEuOTktLjMxIDEuNTd2My41N0gxNC41eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNS40MiA4LjUzaDEuNjF2Ni45Mkg1LjQydi0uNzJjLS43MS44Mi0xLjU3LjkzLTIuMDcuOTMtMi4xMyAwLTMuMzUtMS43OC0zLjM1LTMuNjggMC0yLjI1IDEuNTQtMy42MyAzLjM3LTMuNjMuNSAwIDEuNC4xMyAyLjA1Ljk5em0tMy43NyAzLjVjMCAxLjIuNzUgMi4yIDEuOTIgMi4yIDEuMDIgMCAxLjk2LS43NCAxLjk2LTIuMTggMC0xLjUyLS45My0yLjI0LTEuOTYtMi4yNC0xLjE3IDAtMS45Mi45OC0xLjkyIDIuMjFtNy4zLTMuNDloMS42MXYuNjJhMyAzIDAgMCAxIC42Ny0uNThjLjMyLS4xOC42Mi0uMjMuOTktLjIzLjQgMCAuODIuMDYgMS4yNy4zM2wtLjY2IDEuNDZhMS40IDEuNCAwIDAgMC0uODMtLjI1Yy0uMzQgMC0uNjkuMDUtMSAuMzgtLjQ1LjQ4LS40NSAxLjE0LS40NSAxLjZ2My41N0g4Ljk0em01LjU2IDBoMS42MXYuNjRhMi4xIDIuMSAwIDAgMSAxLjcxLS44MmMuNzIgMCAxLjQuMzUgMS43OSAxLjAyYTIuNCAyLjQgMCAwIDEgMi4wNS0xLjAyYy44NCAwIDEuNTcuNCAxLjk2IDEuMDkuMTQuMjMuMzcuNzQuMzcgMS43NHY0LjI4aC0xLjYxdi0zLjgxYTMgMyAwIDAgMC0uMTYtMS4yMy45LjkgMCAwIDAtLjkyLS42Yy0uNCAwLS43NC4yLS45NS41LS4yOS40LS4zMi45OS0uMzIgMS41N3YzLjU3aC0xLjYxdi0zLjgxYzAtLjc3LS4wOC0xLjA5LS4xNS0xLjIzYS45LjkgMCAwIDAtLjkzLS42Yy0uNCAwLS43NC4yLS45NS41LS4yOC40LS4zMS45OS0uMzEgMS41N3YzLjU3SDE0LjV6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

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
