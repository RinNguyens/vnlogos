// WorkOS logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyMiI+PHRpdGxlPldvcmtPUzwvdGl0bGU+PHBhdGggZmlsbD0iIzYzNjNmMSIgZD0iTTE0OSAwYTQ0IDQ0IDAgMCAwLTEyIDEzbC0uNiAxLTEwLjkgMTguNy00NS4xIDc4LjIgNDIuNyA3NC0xMC44IDE4LjdhMzYuNCAzNi40IDAgMCAxLTYzLjItLjJsLS41LS44LTQ0LjgtNzcuOFEwIDExOC41IDAgMTExYTI3IDI3IDAgMCAxIDMuMy0xM2wuNS0uOSA0Ni4xLTgwQTM0IDM0IDAgMCAxIDc4LjcgMGguN3ptMTQuNCAyYzE2LjItNS41IDM0IDEgNDMgMTUuNmwuNC43TDI1Mi4yIDk3YTI3IDI3IDAgMCAxIC41IDI3bC0uNS44LTQ2LjEgODBhMzQgMzQgMCAwIDEtMjguOCAxN0gxMDdhNDUgNDUgMCAwIDAgMTItMTIuOGwuNi0xIDEwLjktMTguOCA0NS4xLTc4LjNMMTMzIDM3bDEwLTE3LjdjNC42LTggMTEuNi0xNC40IDIwLjMtMTcuMyIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNDAiIGhlaWdodD0iMjA4IiBmaWxsPSJub25lIiB2aWV3Qm94PSIwIDAgMjQwIDIwOCI+PHRpdGxlPldvcmtPUzwvdGl0bGU+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTAgMTA0YzAgNC41NiAxLjIgOS4xMiAzLjUyIDEzLjA0bDQyLjA4IDcyLjg4YzQuMzIgNy40NCAxMC44OCAxMy41MiAxOS4wNCAxNi4yNGEzNC4xNCAzNC4xNCAwIDAgMCA0MC42NC0xNS4yOGwxMC4xNi0xNy42TDc1LjM2IDEwNGw0Mi4zMi03My4zNiAxMC4xNi0xNy42QTQxIDQxIDAgMCAxIDEzOS43NiAwSDc0LjQ4Yy0xMS40NCAwLTIyIDYuMDgtMjcuNjggMTZMMy41MiA5MC45NkEyNS43IDI1LjcgMCAwIDAgMCAxMDQiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMjQwIDEwNGMwLTQuNTYtMS4yLTkuMTItMy41Mi0xMy4wNGwtNDIuNjQtNzMuODRBMzQuMyAzNC4zIDAgMCAwIDE1My4yIDEuODRjLTguMTYgMi43Mi0xNC43MiA4LjgtMTkuMDQgMTYuMjRsLTkuNiAxNi41NkwxNjQuNjQgMTA0bC00Mi4zMiA3My4zNi0xMC4xNiAxNy42QTQyIDQyIDAgMCAxIDEwMC4yNCAyMDhoNjUuMjhjMTEuNDQgMCAyMi02LjA4IDI3LjY4LTE2bDQzLjI4LTc0Ljk2QTI1LjcgMjUuNyAwIDAgMCAyNDAgMTA0Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyMiI+PHRpdGxlPldvcmtPUzwvdGl0bGU+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTQ5IDBhNDQgNDQgMCAwIDAtMTIgMTNsLS42IDEtMTAuOSAxOC43LTQ1LjEgNzguMiA0Mi43IDc0LTEwLjggMTguN2EzNi40IDM2LjQgMCAwIDEtNjMuMi0uMmwtLjUtLjgtNDQuOC03Ny44UTAgMTE4LjUgMCAxMTFhMjcgMjcgMCAwIDEgMy4zLTEzbC41LS45IDQ2LjEtODBBMzQgMzQgMCAwIDEgNzguNyAwaC43em0xNC40IDJjMTYuMi01LjUgMzQgMSA0MyAxNS42bC40LjdMMjUyLjIgOTdhMjcgMjcgMCAwIDEgLjUgMjdsLS41LjgtNDYuMSA4MGEzNCAzNCAwIDAgMS0yOC44IDE3SDEwN2E0NSA0NSAwIDAgMCAxMi0xMi44bC42LTEgMTAuOS0xOC44IDQ1LjEtNzguM0wxMzMgMzdsMTAtMTcuN2M0LjYtOCAxMS42LTE0LjQgMjAuMy0xNy4zIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type WorkosLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** WorkOS, brand colour #6363F1. */
export function WorkosLogo({ size = 48, variant = "icon", color = "currentColor", alt = "WorkOS", style, ...props }: WorkosLogoProps) {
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

export default WorkosLogo;
