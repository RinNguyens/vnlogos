// Nuxt logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE2OCI+PHRpdGxlPk51eHQ8L3RpdGxlPjxwYXRoIGZpbGw9IiMwMGRjODIiIGQ9Ik0xNDMuNjE4IDE2Ny4wMjloOTUuMTY2YzMuMDIzIDAgNS45OTItLjc3MSA4LjYxLTIuMjM3YTE2Ljk2IDE2Ljk2IDAgMCAwIDYuMzAyLTYuMTE1IDE2LjMgMTYuMyAwIDAgMCAyLjMwNC04LjM1MmMwLTIuOTMyLS43OTktNS44MTEtMi4zMTItOC4zNUwxODkuNzc4IDM0LjZhMTYuOTcgMTYuOTcgMCAwIDAtNi4zMDEtNi4xMTMgMTcuNiAxNy42IDAgMCAwLTguNjA4LTIuMjM4Yy0zLjAyMyAwLTUuOTkxLjc3Mi04LjYwOSAyLjIzOGExNi45NiAxNi45NiAwIDAgMC02LjMgNi4xMTNsLTE2LjM0MiAyNy40NzMtMzEuOTUtNTMuNzI0YTE3IDE3IDAgMCAwLTYuMzA0LTYuMTEyQTE3LjY0IDE3LjY0IDAgMCAwIDk2Ljc1NCAwYy0zLjAyMiAwLTUuOTkyLjc3Mi04LjYxIDIuMjM3YTE3IDE3IDAgMCAwLTYuMzAzIDYuMTEyTDIuMzEgMTQxLjk3NWExNi4zIDE2LjMgMCAwIDAtMi4zMSA4LjM1YzAgMi45MzIuNzkzIDUuODEzIDIuMzA0IDguMzUyYTE2Ljk2IDE2Ljk2IDAgMCAwIDYuMzAyIDYuMTE1IDE3LjYgMTcuNiAwIDAgMCA4LjYxIDIuMjM3aDU5LjczN2MyMy42NjkgMCA0MS4xMjMtMTAuMDg0IDUzLjEzNC0yOS43NThsMjkuMTU5LTQ4Ljk4MyAxNS42MTgtMjYuMjE1IDQ2Ljg3NCA3OC43NDJoLTYyLjQ5MnptLTY3LjY0LTI2LjI0LTQxLjY4OC0uMDFMOTYuNzgyIDM1Ljc5NmwzMS4xODEgNTIuNDkyLTIwLjg3NyAzNS4wODRjLTcuOTc2IDEyLjc2NS0xNy4wMzcgMTcuNDE2LTMxLjEwNyAxNy40MTYiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTMuNDY0IDE5LjgzaDguOTIyYy4yODMgMCAuNTYyLS4wNzMuODA3LS4yMWExLjYgMS42IDAgMCAwIC41OTEtLjU3NCAxLjUzIDEuNTMgMCAwIDAgLjIxNi0uNzgzIDEuNTMgMS41MyAwIDAgMC0uMjE3LS43ODJMMTcuNzkyIDcuNDE0YTEuNiAxLjYgMCAwIDAtLjU5MS0uNTczIDEuNjUgMS42NSAwIDAgMC0uODA3LS4yMWMtLjI4MyAwLS41NjIuMDczLS44MDcuMjFhMS42IDEuNiAwIDAgMC0uNTkuNTczTDEzLjQ2MyA5Ljk5IDEwLjQ3IDQuOTUzYTEuNiAxLjYgMCAwIDAtLjU5MS0uNTczIDEuNjUgMS42NSAwIDAgMC0uODA3LS4yMWMtLjI4NCAwLS41NjIuMDczLS44MDcuMjFhMS42IDEuNiAwIDAgMC0uNTkxLjU3M0wuMjE2IDE3LjQ4MWExLjUzIDEuNTMgMCAwIDAtLjIxNy43ODJjMCAuMjc1LjA3NC41NDUuMjE2Ljc4M2ExLjYgMS42IDAgMCAwIC41OS41NzRjLjI0Ni4xMzcuNTI1LjIxLjgwOC4yMWg1LjZjMi4yMiAwIDMuODU2LS45NDYgNC45ODItMi43OWwyLjczMy00LjU5MyAxLjQ2NC0yLjQ1NyA0LjM5NSA3LjM4MmgtNS44NTlabS02LjM0MS0yLjQ2LTMuOTA4LS4wMDIgNS44NTgtOS44NDIgMi45MjMgNC45MjEtMS45NTcgMy4yOWMtLjc0OCAxLjE5Ni0xLjU5NyAxLjYzMi0yLjkxNiAxLjYzMiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type NuxtLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Nuxt, brand colour #00DC82. */
export function NuxtLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Nuxt", style, ...props }: NuxtLogoProps) {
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

export default NuxtLogo;
