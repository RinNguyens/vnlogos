// Convex logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNlZTM0MmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE1LjA5IDE4LjkxNmMzLjQ4OC0uMzg3IDYuNzc2LTIuMjQ2IDguNTg2LTUuMzQ4LS44NTcgNy42NzMtOS4yNDcgMTIuNTIyLTE2LjA5NSA5LjU0NWEzLjQ3IDMuNDcgMCAwIDEtMS41NDctMS4zMTRjLTEuNTM5LTIuNDE3LTIuMDQ0LTUuNDkyLTEuMzE4LTguMjgyIDIuMDc3IDMuNTg0IDYuMyA1Ljc4IDEwLjM3NCA1LjM5OW0tMTAuNTAxLTcuNjVjLTEuNDE0IDMuMjY2LTEuNDc1IDcuMDkyLjI1OCAxMC4yNC02LjEtNC41OS02LjAzMy0xNC40MS0uMDc0LTE4Ljk1M2EzLjQ0IDMuNDQgMCAwIDEgMS44OTMtLjcwN2MyLjgyNS0uMTUgNS42OTUuOTQyIDcuNzA4IDIuOTc3LTQuMDkuMDQtOC4wNzMgMi42Ni05Ljc4NSA2LjQ0Mm0xMS43NTctNS40MzdDMTQuMjgzIDIuOTUxIDExLjA1My45OTIgNy41MTUuOTMzYzYuODQtMy4xMDUgMTUuMjUzIDEuOTI5IDE2LjE3IDkuMzdhMy42IDMuNiAwIDAgMS0uMzM0IDIuMDJjLTEuMjc4IDIuNTk0LTMuNjQ3IDQuNjA3LTYuNDE2IDUuMzUyIDIuMDI5LTMuNzYzIDEuNzc4LTguMzYtLjU4OS0xMS44NDciLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTUuMDkgMTguOTJhMTEuMyAxMS4zIDAgMCAwIDguNTktNS4zNWMtLjg2IDcuNjctOS4yNSAxMi41Mi0xNi4xIDkuNTRhMy41IDMuNSAwIDAgMS0xLjU1LTEuMzEgMTAuNiAxMC42IDAgMCAxLTEuMzEtOC4yOCAxMS4xIDExLjEgMCAwIDAgMTAuMzcgNS40bS0xMC41LTcuNjVjLTEuNDEgMy4yNi0xLjQ4IDcuMDkuMjYgMTAuMjQtNi4xLTQuNi02LjA0LTE0LjQxLS4wOC0xOC45NmEzLjQgMy40IDAgMCAxIDEuOS0uN2MyLjgyLS4xNSA1LjcuOTQgNy43IDIuOTdhMTEuMiAxMS4yIDAgMCAwLTkuNzggNi40NW0xMS43Ni01LjQ0QzE0LjI4IDIuOTUgMTEuMDUuOTkgNy41LjkzYzYuODUtMy4xIDE1LjI2IDEuOTMgMTYuMTggOS4zN2EzLjYgMy42IDAgMCAxLS4zNCAyLjAyIDEwLjIgMTAuMiAwIDAgMS02LjQxIDUuMzUgMTEuNSAxMS41IDAgMCAwLS42LTExLjg0Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type ConvexLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Convex, brand colour #EE342F. */
export function ConvexLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Convex", style, ...props }: ConvexLogoProps) {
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

export default ConvexLogo;
