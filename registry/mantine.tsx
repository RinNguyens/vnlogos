// Mantine logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1OCI+PHRpdGxlPk1hbnRpbmU8L3RpdGxlPjxwYXRoIGZpbGw9IiMzMzlhZjAiIGQ9Ik0yNTYgMTI4LjdDMjU2IDU3LjYgMTk4LjcgMCAxMjggMFMwIDU3LjYgMCAxMjguN3M1Ny4zIDEyOC42IDEyOCAxMjguNiAxMjgtNTcuNiAxMjgtMTI4LjYiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTEwLjYgNjQuMWExMCAxMCAwIDAgMSA3LjIgMS44IDc5IDc5IDAgMCAxIDExLjcgMTAuN2wuOSAxSDE1OGE5LjggOS44IDAgMCAxIC4zIDE5LjZoLTE1LjZhNzggNzggMCAwIDEgNi40IDMxIDc4IDc4IDAgMCAxLTYgMzBsLS40IDEuMUgxNThhOS44IDkuOCAwIDAgMSAuMyAxOS42aC0yOGE3OSA3OSAwIDAgMS0xMi41IDExLjcgOS43IDkuNyAwIDAgMS0xMy42LTIgMTAgMTAgMCAwIDEtMS43LTMuNSAxMCAxMCAwIDAgMSAxLjEtNy40IDEwIDEwIDAgMCAxIDIuNi0yLjggNTggNTggMCAwIDAgMC05My4zIDEwIDEwIDAgMCAxLTIuNi0yLjggMTAgMTAgMCAwIDEgLjMtMTAuNWwuMy0uM2ExMCAxMCAwIDAgMSA2LjQtMy45bS0xLjggNDcuNGExNCAxNCAwIDAgMSA0LjcgMy4zIDE1IDE1IDAgMCAxIDMuMiA0LjggMTUgMTUgMCAwIDEgMSA1LjcgMTUgMTUgMCAwIDEtNC40IDEwLjEgMTQgMTQgMCAwIDEtMTAgNC4yIDE0IDE0IDAgMCAxLTEwLjItNC4yIDE1IDE1IDAgMCAxLTQuMy0xMCAxNSAxNSAwIDAgMSAxLTUuOCAxNSAxNSAwIDAgMSAzLTQuOCAxNCAxNCAwIDAgMSA0LjgtMy4zIDE0IDE0IDAgMCAxIDExLjIgMCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU4Ij48ZGVmcz48bWFzayBpZD0ibWFudGluZS1tb25vLWN1dCIgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyNTgiIHg9IjAiIHk9IjAiIG1hc2tVbml0cz0idXNlclNwYWNlT25Vc2UiPjx0aXRsZT5NYW50aW5lPC90aXRsZT48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMjU2IDEyOC43QzI1NiA1Ny42IDE5OC43IDAgMTI4IDBTMCA1Ny42IDAgMTI4LjdzNTcuMyAxMjguNiAxMjggMTI4LjYgMTI4LTU3LjYgMTI4LTEyOC42Ii8+PHBhdGggZD0iTTExMC42IDY0LjFhMTAgMTAgMCAwIDEgNy4yIDEuOCA3OSA3OSAwIDAgMSAxMS43IDEwLjdsLjkgMUgxNThhOS44IDkuOCAwIDAgMSAuMyAxOS42aC0xNS42YTc4IDc4IDAgMCAxIDYuNCAzMSA3OCA3OCAwIDAgMS02IDMwbC0uNCAxLjFIMTU4YTkuOCA5LjggMCAwIDEgLjMgMTkuNmgtMjhhNzkgNzkgMCAwIDEtMTIuNSAxMS43IDkuNyA5LjcgMCAwIDEtMTMuNi0yIDEwIDEwIDAgMCAxLTEuNy0zLjUgMTAgMTAgMCAwIDEgMS4xLTcuNCAxMCAxMCAwIDAgMSAyLjYtMi44IDU4IDU4IDAgMCAwIDAtOTMuMyAxMCAxMCAwIDAgMS0yLjYtMi44IDEwIDEwIDAgMCAxIC4zLTEwLjVsLjMtLjNhMTAgMTAgMCAwIDEgNi40LTMuOW0tMS44IDQ3LjRhMTQgMTQgMCAwIDEgNC43IDMuMyAxNSAxNSAwIDAgMSAzLjIgNC44IDE1IDE1IDAgMCAxIDEgNS43IDE1IDE1IDAgMCAxLTQuNCAxMC4xIDE0IDE0IDAgMCAxLTEwIDQuMiAxNCAxNCAwIDAgMS0xMC4yLTQuMiAxNSAxNSAwIDAgMS00LjMtMTAgMTUgMTUgMCAwIDEgMS01LjggMTUgMTUgMCAwIDEgMy00LjggMTQgMTQgMCAwIDEgNC44LTMuMyAxNCAxNCAwIDAgMSAxMS4yIDAiLz48L21hc2s+PC9kZWZzPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTAgMGgyNTZ2MjU4SDB6IiBtYXNrPSJ1cmwoI21hbnRpbmUtbW9uby1jdXQpIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type MantineLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Mantine, brand colour #339AF0. */
export function MantineLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Mantine", style, ...props }: MantineLogoProps) {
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

export default MantineLogo;
