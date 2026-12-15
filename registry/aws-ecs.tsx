// AWS ECS logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkFXUyBFbGFzdGljIENvbnRhaW5lciBTZXJ2aWNlIChFQ1MpPC90aXRsZT48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImF3cy1lY3MtYSIgeDE9IjAlIiB4Mj0iMTAwJSIgeTE9IjEwMCUiIHkyPSIwJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2M4NTExYiIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2Y5MCIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9InVybCgjYXdzLWVjcy1hKSIgZD0iTTAgMGgyNTZ2MjU2SDB6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTIwNC44IDE1NC4zIDE3OS4yIDEzOXYtMzYuNnEwLTEuOC0xLjYtMi44bC0zNi44LTIxLjR2LTMxbDY0IDM3Ljh6bTQuOC03My45LTcwLjQtNDEuNmEzIDMgMCAwIDAtMy4yIDAgMyAzIDAgMCAwLTEuNiAyLjhWODBxMCAxLjggMS42IDIuOGwzNi44IDIxLjR2MzYuNnEwIDEuOCAxLjYgMi43bDMyIDE5LjJhMyAzIDAgMCAwIDMuMiAwIDMgMyAwIDAgMCAxLjYtMi43VjgzLjJxMC0xLjgtMS42LTIuOE0xMjkuNCAyMTRsLTc1LTQwVjg1bDY0LTM3Ljh2MzFMODQuNyA5OS43YTMgMyAwIDAgMC0xLjUgMi43djU0LjRxLjEgMiAxLjcgMi44bDQzIDIyLjRxMS42LjggMyAwbDQxLjgtMjEuNSAyNS43IDE1LjR6bTc3LTQwLjctMzItMTkuMmEzIDMgMCAwIDAtMy0uMWwtNDIgMjEuNi0zOS44LTIwLjd2LTUwLjdsMzMuNy0yMS41YTMgMyAwIDAgMCAxLjUtMi43VjQxLjZhMyAzIDAgMCAwLTEuNi0yLjggMyAzIDAgMCAwLTMuMiAwTDQ5LjYgODAuNGEzIDMgMCAwIDAtMS42IDIuOFYxNzZxLjEgMiAxLjcgMi44bDc4LjIgNDEuNmEzIDMgMCAwIDAgMy4xIDBsNzUuMy00MS42YTMgMyAwIDAgMCAxLjctMi43IDMgMyAwIDAgMC0xLjYtMi44Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48ZGVmcz48bWFzayBpZD0iYXdzLWVjcy1tb25vLWN1dCIgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyNTYiIHg9IjAiIHk9IjAiIG1hc2tVbml0cz0idXNlclNwYWNlT25Vc2UiPjxnIGZpbGw9IiNmZmYiPjx0aXRsZT5BV1MgRWxhc3RpYyBDb250YWluZXIgU2VydmljZSAoRUNTKTwvdGl0bGU+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTAgMGgyNTZ2MjU2SDB6Ii8+PHBhdGggZmlsbD0iIzAwMCIgZD0iTTIwNC44IDE1NC4zIDE3OS4yIDEzOXYtMzYuNnEwLTEuOC0xLjYtMi44bC0zNi44LTIxLjR2LTMxbDY0IDM3Ljh6bTQuOC03My45LTcwLjQtNDEuNmEzIDMgMCAwIDAtMy4yIDAgMyAzIDAgMCAwLTEuNiAyLjhWODBxMCAxLjggMS42IDIuOGwzNi44IDIxLjR2MzYuNnEwIDEuOCAxLjYgMi43bDMyIDE5LjJhMyAzIDAgMCAwIDMuMiAwIDMgMyAwIDAgMCAxLjYtMi43VjgzLjJxMC0xLjgtMS42LTIuOE0xMjkuNCAyMTRsLTc1LTQwVjg1bDY0LTM3Ljh2MzFMODQuNyA5OS43YTMgMyAwIDAgMC0xLjUgMi43djU0LjRxLjEgMiAxLjcgMi44bDQzIDIyLjRxMS42LjggMyAwbDQxLjgtMjEuNSAyNS43IDE1LjR6bTc3LTQwLjctMzItMTkuMmEzIDMgMCAwIDAtMy0uMWwtNDIgMjEuNi0zOS44LTIwLjd2LTUwLjdsMzMuNy0yMS41YTMgMyAwIDAgMCAxLjUtMi43VjQxLjZhMyAzIDAgMCAwLTEuNi0yLjggMyAzIDAgMCAwLTMuMiAwTDQ5LjYgODAuNGEzIDMgMCAwIDAtMS42IDIuOFYxNzZxLjEgMiAxLjcgMi44bDc4LjIgNDEuNmEzIDMgMCAwIDAgMy4xIDBsNzUuMy00MS42YTMgMyAwIDAgMCAxLjctMi43IDMgMyAwIDAgMC0xLjYtMi44Ii8+PC9nPjwvbWFzaz48L2RlZnM+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMCAwaDI1NnYyNTZIMHoiIG1hc2s9InVybCgjYXdzLWVjcy1tb25vLWN1dCkiLz48L3N2Zz4K\") center / contain no-repeat";

export type AwsEcsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** AWS ECS, brand colour #C8511B. */
export function AwsEcsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "AWS ECS", style, ...props }: AwsEcsLogoProps) {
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

export default AwsEcsLogo;
