// Passbolt logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIzMyI+PHBhdGggZmlsbD0iI2Q0MDAwMCIgZD0ibTEzNy45MDkgMCAuMzkuMDA3IDEuMDg2LjA1MWEyNS42IDI1LjYgMCAwIDEgMTQuOCA2LjAxbC44My43MzIuNzg1Ljc1NyA5My4xMjUgOTMuNTUyYzkuMzI4IDkuMzcgOS40MTEgMjQuMDA3LjM3NCAzMy42NDVsLS42My42NDktLjY0OC42MjEtOTYuNTUgODkuNDg1Yy05Ljc2NCA5LjA1NS0yNC44MTQgOS4zMy0zNC42NzcuNzdsLS42OC0uNjEyLS42NTItLjYzMS01My45NDgtNTQuMTYyYTEuNjUgMS42NSAwIDAgMSAuMjUtMi41MzVjMTEuMzg3LTcuNjQ2IDE5LjY3NC0xOS4wNjQgMjMuMjY0LTMyLjE2NmwuMzQzLTEuMzE2LjMyNS0xLjM4NGExLjY1IDEuNjUgMCAwIDEgMS4zMjUtMS4yNDlsLjI4Mi0uMDI0aDQwLjI0N2MuODEgMCAxLjQ4NC41ODQgMS42MjMgMS4zNTRsLjAyNy4yOTd2MTUuNjI3YzAgNC43NDQgMy41NDkgOC42NjggOC4xMzggOS4yMDRsLjU1NS4wNDguNTc1LjAxNmgxOS44MDJjNC43NDQgMCA4LjY2OC0zLjU0OSA5LjIwNC04LjEzN2wuMDQ3LS41NTYuMDE3LS41NzV2LTE1LjYyN2MwLS44MS41ODQtMS40ODQgMS4zNTQtMS42MjRsLjI5Ni0uMDI3aDcuMDY1YzQuODMxIDAgOC43OC0zLjU3NCA5LjMxMi04LjI0NGwuMDQ3LS41NjYuMDE2LS41NjVWMTEyLjU1YzAtNC44NTQtMy41OTctOC44NzctOC4yNDgtOS40MThsLS41NjMtLjA0OC0uNTY0LS4wMTZIODUuMTYyYTEuNjUgMS42NSAwIDAgMS0xLjU0OS0xLjA4Yy00Ljc1MS0xMi44OTctMTQuMTctMjMuNjktMjYuMzc1LTMwLjM2MmwtMS4yMy0uNjUzLTEuMjM2LS42MmExLjY1IDEuNjUgMCAwIDEtLjU4Ni0yLjQ1OWwuMjA0LS4yMjcgNjUuNDAxLTYwLjU4NWM0LjM5Ny00LjA3NyA5Ljk1OS02LjUwOCAxNS43NjUtNi45NjRsMS4xMDUtLjA3OS44NTktLjAzNnpNMjguNjQ5IDkzLjQ5N2MxNS44MTYgMCAyOC42NSAxMi41OCAyOC42NSAyOC4xMTVzLTEyLjgzNCAyOC4xMTUtMjguNjUgMjguMTE1UzAgMTM3LjE0NyAwIDEyMS42MTJzMTIuODM0LTI4LjExNSAyOC42NS0yOC4xMTUiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMS4zOTMgOS43MzZhMi43IDIuNyAwIDAgMSAxLjE0NS0uMjc0aC4wMDFjMS4zOTEgMCAyLjUzOCAxLjE1MyAyLjQ4MyAyLjUyNWEyLjUxIDIuNTEgMCAwIDEtMi41MSAyLjUyNGMtLjQzOCAwLS44NDctLjExLTEuMjAyLS4zMDJBMi41MiAyLjUyIDAgMCAxIDAgMTEuOTg3YzAtLjk4OC41NzItMS44NCAxLjM5My0yLjI1em0xMi4xNC04LjU2MiA5Ljc3IDkuMTkzaC4wMDFjLjkyOC45MDcuOTI4IDIuMzg3IDAgMy4yNjZsLTkuNzQgOS4xOTNjLS44NzUuNzk1LTIuMjExLjc5NS0zLjA1OCAwbC02LjE2Ny01Ljc5YzEuNjM4LS41NzcgMi44OTQtMS45NDkgMy4zNTgtMy42NWgzLjY4MnYxLjc4MmMwIC40MTEuMzI2Ljc2OC43NjQuNzY4aDIuMWMuNDEgMCAuNzY0LS4zMjkuNzY0LS43Njh2LTEuNzgzaC45NTVjLjQxIDAgLjc2NC0uMzI4Ljc2NC0uNzY4di0xLjI2M2EuNzY0Ljc2NCAwIDAgMC0uNzY0LS43NjdINy42NjdhNS40NCA1LjQ0IDAgMCAwLTMuMzMtMy42MjNsNi4xNC01Ljc5Yy44NzQtLjc5NSAyLjIxLS43OTUgMy4wNTcgMHoiLz48L3N2Zz4K\") center / contain no-repeat";

export type PassboltLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Passbolt, brand colour #D40101. */
export function PassboltLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Passbolt", style, ...props }: PassboltLogoProps) {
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

export default PassboltLogo;
