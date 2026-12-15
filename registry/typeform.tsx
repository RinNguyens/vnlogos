// Typeform logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NyI+PHBhdGggZmlsbD0iIzI2MjYyNyIgZD0iTTEyMS4yLjVjMzMtMi43IDU2LjggNiA4Mi4zIDMxLjVhMTc2IDE3NiAwIDAgMSA1MC44IDEwMS4yYzUuNSA0Mi4zLTIgNzMuOC0yNS4zIDk3LTIyLjMgMjItNTQuOCAyOS4zLTk4LjIgMjUuN2wtMS44LS4yYTEzMSAxMzEgMCAwIDEtODguNC00MS4yQzEzLjYgMTg3LjEtLjcgMTU2IDAgMTIzLjRhNzkgNzkgMCAwIDEgMTMuNy00M2M1LjctOC44IDExLjUtMTUuNiAyMy43LTI4LjFsNC00LjIgNC41LTQuNUM3NC43IDE0LjYgOTMuNyAyLjcgMTIxLjIuNU0yMDEuNSAzNGMtMjUtMjUtNDcuOC0zMy40LTgwLTMwLjgtMjcuMiAyLjMtNDUuOCAxNC4xLTc1IDQzLjdsLTIgMi4xYTIyNCAyMjQgMCAwIDAtMjYuOCAzMC40bC0uOSAxLjMtLjggMS4yYTc3IDc3IDAgMCAwLTEzLjIgNDEuNWMtLjcgMzEuOSAxMy4yIDYyLjMgMzkuOCA4OS4yQzY3LjggMjM4LjIgOTMuOCAyNTAgMTMxIDI1M2wxLjkuMmM0MS43IDMuMiA3Mi45LTQgOTQuMS0yNS4xIDIyLjYtMjIuNCAzMC01My4xIDI0LjUtOTQuNmExNzQgMTc0IDAgMCAwLTUwLTk5LjZNMTY3IDkzLjR2MTMuNWgtMjguOHY3Ny44aC0xNC40VjEwN0g5NVY5My40eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NyI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTEyMS4yLjVjMzMtMi43IDU2LjggNiA4Mi4zIDMxLjVhMTc2IDE3NiAwIDAgMSA1MC44IDEwMS4yYzUuNSA0Mi4zLTIgNzMuOC0yNS4zIDk3LTIyLjMgMjItNTQuOCAyOS4zLTk4LjIgMjUuN2wtMS44LS4yYTEzMSAxMzEgMCAwIDEtODguNC00MS4yQzEzLjYgMTg3LjEtLjcgMTU2IDAgMTIzLjRhNzkgNzkgMCAwIDEgMTMuNy00M2M1LjctOC44IDExLjUtMTUuNiAyMy43LTI4LjFsNC00LjIgNC41LTQuNUM3NC43IDE0LjYgOTMuNyAyLjcgMTIxLjIuNU0yMDEuNSAzNGMtMjUtMjUtNDcuOC0zMy40LTgwLTMwLjgtMjcuMiAyLjMtNDUuOCAxNC4xLTc1IDQzLjdsLTIgMi4xYTIyNCAyMjQgMCAwIDAtMjYuOCAzMC40bC0uOSAxLjMtLjggMS4yYTc3IDc3IDAgMCAwLTEzLjIgNDEuNWMtLjcgMzEuOSAxMy4yIDYyLjMgMzkuOCA4OS4yQzY3LjggMjM4LjIgOTMuOCAyNTAgMTMxIDI1M2wxLjkuMmM0MS43IDMuMiA3Mi45LTQgOTQuMS0yNS4xIDIyLjYtMjIuNCAzMC01My4xIDI0LjUtOTQuNmExNzQgMTc0IDAgMCAwLTUwLTk5LjZNMTY3IDkzLjR2MTMuNWgtMjguOHY3Ny44aC0xNC40VjEwN0g5NVY5My40eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTUuNSAxMy4wNGMtLjUgMC0uNzUtLjQyLS43NS0uOTJzLjI1LS45Ljc1LS45Yy41MiAwIC43Ni40MS43Ni45IDAgLjUxLS4yNi45Mi0uNzYuOTJtLTQuODktMS44MWMuMyAwIC40Mi4xNi40Mi4zMXEwIC41Mi0xLjEzLjU0YzAtLjQ0LjI1LS44Ni43MS0uODZtLTMuMjQgMS44Yy0uNDcgMC0uNjctLjM4LS42Ny0uOTFzLjItLjkuNjctLjkuNy4zOC43LjljMCAuNTQtLjIzLjkyLS43LjkybS00LTIuMzRoLS43M2wxLjIyIDIuOGMtLjIzLjUzLS4zNi42Ni0uNTIuNjZzLS4zMy0uMTQtLjQ1LS4yNmwtLjMyLjQzcS4zNS4zNS44My4zNi41OC0uMDEuODUtLjYybDEuNDItMy4zN2gtLjczbC0uNzQgMnptMTkuNTYuNTJjLjM2IDAgLjQzLjI1LjQzLjgzdjEuNTFIMjR2LTEuOTFjMC0uNjktLjQ3LS45OS0uOTEtLjk5LS4zOSAwLS43NC4yNC0uOTQuNjlhLjkuOSAwIDAgMC0uOS0uNjljLS4zNiAwLS43Mi4yMy0uOTIuNjd2LS42M2gtLjY0djIuODZoLjY0di0xLjIyYzAtLjYyLjMzLTEuMTIuNzctMS4xMi4zNiAwIC40Mi4yNS40Mi44M3YxLjUxaC42NHYtMS4yMmMwLS42Mi4zMy0xLjEyLjc3LTEuMTJtLTUuMS0uNTJoLS4zMnYyLjg2aC42M3YtMS4xYzAtLjY5LjMxLTEuMTYuNzYtMS4xNmExIDEgMCAwIDEgLjMzLjA1bC4xLS42OC0uMjMtLjAxYy0uNDUgMC0uNzcuMy0uOTYuN3YtLjY2em0tMi4zMy0uMDRhMS40IDEuNCAwIDAgMC0xLjQyIDEuNDVjMCAuODUuNTggMS40OCAxLjQyIDEuNDguODUgMCAxLjQzLS42NSAxLjQzLTEuNDggMC0uODEtLjYtMS40NS0xLjQzLTEuNDVtLTQuODUgMi4zOGEuNy43IDAgMCAxLS42OS0uNTJjLjg1LS4wMyAxLjY4LS4yNCAxLjY4LS45OSAwLS40My0uNDItLjg3LTEuMDMtLjg3LS44MiAwLTEuMzcuNjctMS4zNyAxLjQ2IDAgLjgzLjU0IDEuNDcgMS4zNiAxLjQ3LjU2IDAgLjkyLS4yMiAxLjItLjU1bC0uMy0uNDJjLS4zMy4zMy0uNTQuNDItLjg1LjQyTTcuNSAxMC42NmEuOS45IDAgMCAwLS43OC40OHYtLjQ0aC0uNjR2My45OGguNjR2LTEuNDJjLjE0LjIuNDUuMzQuNzIuMzQuODUgMCAxLjMtLjYzIDEuMy0xLjQ4IDAtLjg0LS40NC0xLjQ2LTEuMjQtMS40Nm0tNC40OC0xLjFIMHYuNjJoMS4xOHYzLjM4aC42N3YtMy4zOGgxLjE3em05LjUgMS4xNGgtLjM4di41N2guMzh2Mi4yOWguNjR2LTIuMjloLjYydi0uNTdoLS42MnYtLjQ1cS0uMDEtLjQuMzgtLjM4LjE0IDAgLjMxLjA3bC4xNC0uNTRjLS4xMS0uMDctLjM1LS4xLS41LS4xLS42MSAwLS45Ny4zNy0uOTcgMXoiLz48L3N2Zz4K\") center / contain no-repeat";

export type TypeformLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Typeform, brand colour #262627. */
export function TypeformLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Typeform", style, ...props }: TypeformLogoProps) {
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

export default TypeformLogo;
