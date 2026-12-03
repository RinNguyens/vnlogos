// Jasmine logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NSI+PGcgZmlsbD0iIzhhNDE4MiI+PHBhdGggZD0iTTExOC4yNjcgMTA1LjMzNGgxOS43OTVsNC45MTgtNi43MzNWNDUuODc0aC0yOS42Mjd2NTIuNzMzem0tMTIuNzU4IDIzLjUxNyA2LjExNS0xOC43MTctNC45MTktNi43M0w1Ni4yNzEgODcuMTFsLTkuMTU0IDI4LjAxNiA1MC40NCAxNi4yOTZ6bTE4LjU1MSAxOS4zMzYtMTYuMDEyLTExLjU3LTcuOTYgMi41NzItMzEuMTY4IDQyLjY2IDIzLjk2OCAxNy4zMTMgMzEuMTcyLTQyLjY2em0yNC4yMjUtMTEuNTczLTE2LjAxNiAxMS41Ny4wMDQgOC4zMiAzMS4xNjkgNDIuNjU4IDIzLjk2OS0xNy4zMTQtMzEuMTc1LTQyLjY2M3ptLTMuNTgzLTI2LjQ4NCA2LjExOCAxOC43MiA3Ljk1OCAyLjU2OSA1MC40MzUtMTYuMjkzLTkuMTU3LTI4LjAxOC01MC40MzYgMTYuMjk3eiIvPjxwYXRoIGQ9Ik0xMjguMTcuMTA2QzU3LjcxLjEwNi4zODQgNTcuMS4zODQgMTI3LjE1MmMwIDcwLjA3OCA1Ny4zMjYgMTI3LjA4NyAxMjcuNzg4IDEyNy4wODcgNzAuNDU0IDAgMTI3Ljc3NC01Ny4wMDkgMTI3Ljc3NC0xMjcuMDg3IDAtNzAuMDUzLTU3LjMyLTEyNy4wNDYtMTI3Ljc3NC0xMjcuMDQ2bTAgMjUuNzI1YzU2LjI3IDAgMTAxLjkgNDUuMzU3IDEwMS45IDEwMS4zMiAwIDU1Ljk4My00NS42MyAxMDEuMzYtMTAxLjkgMTAxLjM2LTU2LjI4NyAwLTEwMS45MTItNDUuMzc3LTEwMS45MTItMTAxLjM2IDAtNTUuOTYzIDQ1LjYyNS0xMDEuMzIgMTAxLjkxMy0xMDEuMzIiLz48cGF0aCBkPSJtMjA1LjU2NSAxNTUuMzkxLTM4LjMzOC0xMi4zODcgMi41MzUtNy43NjUgMzguMzM4IDEyLjM4N3pNMTU2LjY3IDk0LjE5bC02LjY0NS00Ljc5OCAyMy42OTMtMzIuNDI5IDYuNjQ0IDQuNzk5em0tNTYuNTk4LS4yOTUtMjMuNjktMzIuNDMgNi42NDQtNC43OTggMjMuNjkgMzIuNDI4em0tNDkuNDY0IDYxLjAxMi0yLjUzNi03Ljc2NSAzOC4zMzQtMTIuMzgyIDIuNTM3IDcuNzY1em03My4xOTkgNTMuMjUyaDguMjExdi00MC4wODVoLTguMjF6Ii8+PC9nPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NSI+PGcgZmlsbD0iIzk0NDY4YyI+PHBhdGggZD0iTTExOC4yNjcgMTA1LjMzNGgxOS43OTVsNC45MTgtNi43MzNWNDUuODc0aC0yOS42Mjd2NTIuNzMzem0tMTIuNzU4IDIzLjUxNyA2LjExNS0xOC43MTctNC45MTktNi43M0w1Ni4yNzEgODcuMTFsLTkuMTU0IDI4LjAxNiA1MC40NCAxNi4yOTZ6bTE4LjU1MSAxOS4zMzYtMTYuMDEyLTExLjU3LTcuOTYgMi41NzItMzEuMTY4IDQyLjY2IDIzLjk2OCAxNy4zMTMgMzEuMTcyLTQyLjY2em0yNC4yMjUtMTEuNTczLTE2LjAxNiAxMS41Ny4wMDQgOC4zMiAzMS4xNjkgNDIuNjU4IDIzLjk2OS0xNy4zMTQtMzEuMTc1LTQyLjY2M3ptLTMuNTgzLTI2LjQ4NCA2LjExOCAxOC43MiA3Ljk1OCAyLjU2OSA1MC40MzUtMTYuMjkzLTkuMTU3LTI4LjAxOC01MC40MzYgMTYuMjk3eiIvPjxwYXRoIGQ9Ik0xMjguMTcuMTA2QzU3LjcxLjEwNi4zODQgNTcuMS4zODQgMTI3LjE1MmMwIDcwLjA3OCA1Ny4zMjYgMTI3LjA4NyAxMjcuNzg4IDEyNy4wODcgNzAuNDU0IDAgMTI3Ljc3NC01Ny4wMDkgMTI3Ljc3NC0xMjcuMDg3IDAtNzAuMDUzLTU3LjMyLTEyNy4wNDYtMTI3Ljc3NC0xMjcuMDQ2bTAgMjUuNzI1YzU2LjI3IDAgMTAxLjkgNDUuMzU3IDEwMS45IDEwMS4zMiAwIDU1Ljk4My00NS42MyAxMDEuMzYtMTAxLjkgMTAxLjM2LTU2LjI4NyAwLTEwMS45MTItNDUuMzc3LTEwMS45MTItMTAxLjM2IDAtNTUuOTYzIDQ1LjYyNS0xMDEuMzIgMTAxLjkxMy0xMDEuMzIiLz48cGF0aCBkPSJtMjA1LjU2NSAxNTUuMzkxLTM4LjMzOC0xMi4zODcgMi41MzUtNy43NjUgMzguMzM4IDEyLjM4N3pNMTU2LjY3IDk0LjE5bC02LjY0NS00Ljc5OCAyMy42OTMtMzIuNDI5IDYuNjQ0IDQuNzk5em0tNTYuNTk4LS4yOTUtMjMuNjktMzIuNDMgNi42NDQtNC43OTggMjMuNjkgMzIuNDI4em0tNDkuNDY0IDYxLjAxMi0yLjUzNi03Ljc2NSAzOC4zMzQtMTIuMzgyIDIuNTM3IDcuNzY1em03My4xOTkgNTMuMjUyaDguMjExdi00MC4wODVoLTguMjF6Ii8+PC9nPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuNTkxIDE5LjY0OWguNzcxdi0zLjc4NmgtLjc3em0tNi44NzQtNS4wMy0uMjM4LS43MzMgMy42LTEuMTcuMjM4LjczNS0zLjYgMS4xN200LjY0NS01Ljc2Mkw3LjEzOCA1Ljc5NmwuNjI0LS40NTMgMi4yMjQgMy4wNjJ6bTUuMzE1LjAyOC0uNjI0LS40NTQgMi4yMjUtMy4wNjIuNjI0LjQ1M3ptNC41OTIgNS43OC0zLjYtMS4xNy4yMzgtLjczNCAzLjYgMS4xN3pNMTIgLjAwMUM1LjM4My4wMDEgMCA1LjM4NCAwIDExLjk5OCAwIDE4LjYxNyA1LjM4MyAyNCAxMiAyNHMxMi01LjM4MiAxMi0xMmMwLTYuNjE3LTUuMzgzLTEyLTEyLTEyem0wIDIuNDNjNS4yODQgMCA5LjU2OSA0LjI4MyA5LjU2OSA5LjU2NyAwIDUuMjg3LTQuMjg1IDkuNTczLTkuNTY5IDkuNTczLTUuMjg2IDAtOS41Ny00LjI4Ni05LjU3LTkuNTczIDAtNS4yODQgNC4yODUtOS41NjcgOS41Ny05LjU2N20xLjU1MiA3Ljk2LjU3NSAxLjc2OC43NDcuMjQyIDQuNzM2LTEuNTM4LS44Ni0yLjY0NS00LjczNiAxLjUzOXptLjMzNyAyLjUtMS41MDQgMS4wOTN2Ljc4NWwyLjkyNyA0LjAzIDIuMjUtMS42MzYtMi45MjctNC4wMjl6bS0yLjI3NSAxLjA5My0xLjUwNC0xLjA5My0uNzQ3LjI0My0yLjkyNyA0LjAyOSAyLjI1IDEuNjM1IDIuOTI4LTQuMDI5ek05Ljg3MyAxMi4xNmwuNTc0LTEuNzY3LS40NjItLjYzNS00LjczNi0xLjU0LS44NiAyLjY0NiA0LjczNyAxLjU0em0xLjE5OC0yLjIyaDEuODU5bC40NjItLjYzNnYtNC45OEgxMC42MXY0Ljk4eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type JasmineLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Jasmine, brand colour #8A4182. */
export function JasmineLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Jasmine", style, ...props }: JasmineLogoProps) {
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
      src={variant === "dark" ? dark : icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default JasmineLogo;
