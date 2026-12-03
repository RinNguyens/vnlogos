// Ruby on Rails logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNkMzAwMDEiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTS43NDEgMTkuMzY1aDguMzZzLTEuNTk4LTcuMjkxIDMuNjkzLTEwLjI0M2wuMTM0LS4wNjZjMS4yODYtLjYzNyA0LjkwNy0yLjQzMSAxMC43MDIgMS44NTQuMTktLjE1OS4zNy0uMjg2LjM3LS4yODZzLTUuNTAzLTUuNDkyLTExLjYzLTQuODc4Yy0zLjA3OS4yNzUtNi44NjcgMy4wNzktOS4wOSA2Ljc4M1MuNzQxIDE5LjM2NS43NDEgMTkuMzY1bTguODA0LS43ODNhMTEgMTEgMCAwIDEtLjEyNy0xLjMzM2wxLjE0My40MTJjLjA2My40OTguMTU5Ljk2My4yNTQgMS4zNzZ6bS03Ljc5OS00LjMxN0wuNTI5IDEzLjgyYy0uMjAxLjQ1NS0uNDIzLjk4NC0uNTI5IDEuMjdsMS4yMTcuNDQ0Yy4xMzctLjM1OS4zNi0uODc4LjUyOS0xLjI2OW03LjgzMS4yOTYuODU3LjY3N3EuMDYzLS42MTkuMjIyLTEuMjM4bC0uNzYyLS42MDNjLS4xMzcuMzkxLS4yMzMuNzgzLS4zMTcgMS4xNjRtMi4wNDItMi42NDYtLjUwOC0uNzYyYy4xOTEtLjI0My40MTMtLjQ4Ni42NTYtLjcwOWwuNDc2LjcyYTYgNiAwIDAgMC0uNjI0Ljc1MU00LjE5IDguODc4bC43NTIuNjU2Yy0uMjU0LjI2NS0uNDk4LjU1MS0uNzIuODM2bC0uODE1LS42OThjLjI0NC0uMjY1LjUwOC0uNTI5Ljc4My0uNzk0bTkuNzk5IDEuMDI3LS4yNDMtLjczYy4yNjUtLjExNy41NzEtLjIzMy45MzEtLjMzOWwuMjMzLjY5OGE3IDcgMCAwIDAtLjkyMS4zNzFtMy4xMjItLjY1Ni4wNDItLjY2N2MuMzM5LjAyMS42ODguMDY0IDEuMDQ4LjEzOGwtLjA0Mi42NTZhNiA2IDAgMCAwLTEuMDQ4LS4xMjdNOC45NDIgNi4zOTJsLS40NzYtLjczMWMtLjI2NS4xMzgtLjU0LjI4Ni0uODI2LjQ1NWwuNDg3Ljc0MWMuMjc1LS4xNjkuNTQtLjMyOC44MTUtLjQ2NW05LjIxNy0uMDUzLjA0Mi0uNzA5Yy0uMDk1LS4wNTMtLjM2LS4xOC0xLjAyNi0uMzcxbC0uMDQzLjY5OWMuMzQ5LjExNi42ODguMjQzIDEuMDI3LjM4MU0xMy4yMzggNS4yOGguMTA2bC0uMjEyLS42NDVxLS40OTIgMC0xLjAxNi4wNjNsLjIwMS42MjVhOSA5IDAgMCAxIC45MjEtLjA0MyIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNLjc0MSAxOS4zNjVoOC4zNnMtMS41OTgtNy4yOTEgMy42OTMtMTAuMjQzbC4xMzQtLjA2NmMxLjI4Ni0uNjM3IDQuOTA3LTIuNDMxIDEwLjcwMiAxLjg1NC4xOS0uMTU5LjM3LS4yODYuMzctLjI4NnMtNS41MDMtNS40OTItMTEuNjMtNC44NzhjLTMuMDc5LjI3NS02Ljg2NyAzLjA3OS05LjA5IDYuNzgzUy43NDEgMTkuMzY1Ljc0MSAxOS4zNjVtOC44MDQtLjc4M2ExMSAxMSAwIDAgMS0uMTI3LTEuMzMzbDEuMTQzLjQxMmMuMDYzLjQ5OC4xNTkuOTYzLjI1NCAxLjM3NnptLTcuNzk5LTQuMzE3TC41MjkgMTMuODJjLS4yMDEuNDU1LS40MjMuOTg0LS41MjkgMS4yN2wxLjIxNy40NDRjLjEzNy0uMzU5LjM2LS44NzguNTI5LTEuMjY5bTcuODMxLjI5Ni44NTcuNjc3cS4wNjMtLjYxOS4yMjItMS4yMzhsLS43NjItLjYwM2MtLjEzNy4zOTEtLjIzMy43ODMtLjMxNyAxLjE2NG0yLjA0Mi0yLjY0Ni0uNTA4LS43NjJjLjE5MS0uMjQzLjQxMy0uNDg2LjY1Ni0uNzA5bC40NzYuNzJhNiA2IDAgMCAwLS42MjQuNzUxTTQuMTkgOC44NzhsLjc1Mi42NTZjLS4yNTQuMjY1LS40OTguNTUxLS43Mi44MzZsLS44MTUtLjY5OGMuMjQ0LS4yNjUuNTA4LS41MjkuNzgzLS43OTRtOS43OTkgMS4wMjctLjI0My0uNzNjLjI2NS0uMTE3LjU3MS0uMjMzLjkzMS0uMzM5bC4yMzMuNjk4YTcgNyAwIDAgMC0uOTIxLjM3MW0zLjEyMi0uNjU2LjA0Mi0uNjY3Yy4zMzkuMDIxLjY4OC4wNjQgMS4wNDguMTM4bC0uMDQyLjY1NmE2IDYgMCAwIDAtMS4wNDgtLjEyN004Ljk0MiA2LjM5MmwtLjQ3Ni0uNzMxYy0uMjY1LjEzOC0uNTQuMjg2LS44MjYuNDU1bC40ODcuNzQxYy4yNzUtLjE2OS41NC0uMzI4LjgxNS0uNDY1bTkuMjE3LS4wNTMuMDQyLS43MDljLS4wOTUtLjA1My0uMzYtLjE4LTEuMDI2LS4zNzFsLS4wNDMuNjk5Yy4zNDkuMTE2LjY4OC4yNDMgMS4wMjcuMzgxTTEzLjIzOCA1LjI4aC4xMDZsLS4yMTItLjY0NXEtLjQ5MiAwLTEuMDE2LjA2M2wuMjAxLjYyNWE5IDkgMCAwIDEgLjkyMS0uMDQzIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type RubyOnRailsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Ruby on Rails, brand colour #D30001. */
export function RubyOnRailsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Ruby on Rails", style, ...props }: RubyOnRailsLogoProps) {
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

export default RubyOnRailsLogo;
