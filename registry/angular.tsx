// Angular logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3MSI+PHRpdGxlPkFuZ3VsYXI8L3RpdGxlPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYW5ndWxhci1hIiB4MT0iMjUuMDcxJSIgeDI9Ijk2LjEzMiUiIHkxPSI5MC45MjklIiB5Mj0iNTUuMTg0JSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2U0MDAzNSIvPjxzdG9wIG9mZnNldD0iMjQlIiBzdG9wLWNvbG9yPSIjZjYwYTQ4Ii8+PHN0b3Agb2Zmc2V0PSIzNS4yJSIgc3RvcC1jb2xvcj0iI2YyMDc1NSIvPjxzdG9wIG9mZnNldD0iNDkuNCUiIHN0b3AtY29sb3I9IiNkYzA4N2QiLz48c3RvcCBvZmZzZXQ9Ijc0LjUlIiBzdG9wLWNvbG9yPSIjOTcxN2U3Ii8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjNmMwMGY1Ii8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9ImFuZ3VsYXItYiIgeDE9IjIxLjg2MyUiIHgyPSI2OC4zNjclIiB5MT0iMTIuMDU4JSIgeTI9IjY4LjIxJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2ZmMzFkOSIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2ZmNWJlMSIgc3RvcC1vcGFjaXR5PSIwIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0idXJsKCNhbmd1bGFyLWEpIiBkPSJtMjU2IDQ1LjE3OS05LjI0NCAxNDUuMTU4TDE1OC4zNzMgMHptLTYxLjIxNyAxODcuNjk3LTY2Ljc4MiAzOC4xMDUtNjYuNzg0LTM4LjEwNUw3NC44IDE5OS45NThoMTA2LjR6TTEyOC4wMDEgNzIuMjQ5bDM0Ljk5NCA4NS4wNzZoLTY5Ljk5ek05LjE0OSAxOTAuMzM3IDAgNDUuMTc5IDk3LjYyNyAweiIvPjxwYXRoIGZpbGw9InVybCgjYW5ndWxhci1iKSIgZD0ibTI1NiA0NS4xNzktOS4yNDQgMTQ1LjE1OEwxNTguMzczIDB6bS02MS4yMTcgMTg3LjY5Ny02Ni43ODIgMzguMTA1LTY2Ljc4NC0zOC4xMDVMNzQuOCAxOTkuOTU4aDEwNi40ek0xMjguMDAxIDcyLjI0OWwzNC45OTQgODUuMDc2aC02OS45OXpNOS4xNDkgMTkwLjMzNyAwIDQ1LjE3OSA5Ny42MjcgMHoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3MSI+PHRpdGxlPkFuZ3VsYXI8L3RpdGxlPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYW5ndWxhci1hIiB4MT0iMjUuMDcxJSIgeDI9Ijk2LjEzMiUiIHkxPSI5MC45MjklIiB5Mj0iNTUuMTg0JSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2U0MDAzNSIvPjxzdG9wIG9mZnNldD0iMjQlIiBzdG9wLWNvbG9yPSIjZjYwYTQ4Ii8+PHN0b3Agb2Zmc2V0PSIzNS4yJSIgc3RvcC1jb2xvcj0iI2YyMDc1NSIvPjxzdG9wIG9mZnNldD0iNDkuNCUiIHN0b3AtY29sb3I9IiNkYzA4N2QiLz48c3RvcCBvZmZzZXQ9Ijc0LjUlIiBzdG9wLWNvbG9yPSIjOTcxN2U3Ii8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjNzMwNWZmIi8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9ImFuZ3VsYXItYiIgeDE9IjIxLjg2MyUiIHgyPSI2OC4zNjclIiB5MT0iMTIuMDU4JSIgeTI9IjY4LjIxJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2ZmMzFkOSIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2ZmNWJlMSIgc3RvcC1vcGFjaXR5PSIwIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0idXJsKCNhbmd1bGFyLWEpIiBkPSJtMjU2IDQ1LjE3OS05LjI0NCAxNDUuMTU4TDE1OC4zNzMgMHptLTYxLjIxNyAxODcuNjk3LTY2Ljc4MiAzOC4xMDUtNjYuNzg0LTM4LjEwNUw3NC44IDE5OS45NThoMTA2LjR6TTEyOC4wMDEgNzIuMjQ5bDM0Ljk5NCA4NS4wNzZoLTY5Ljk5ek05LjE0OSAxOTAuMzM3IDAgNDUuMTc5IDk3LjYyNyAweiIvPjxwYXRoIGZpbGw9InVybCgjYW5ndWxhci1iKSIgZD0ibTI1NiA0NS4xNzktOS4yNDQgMTQ1LjE1OEwxNTguMzczIDB6bS02MS4yMTcgMTg3LjY5Ny02Ni43ODIgMzguMTA1LTY2Ljc4NC0zOC4xMDVMNzQuOCAxOTkuOTU4aDEwNi40ek0xMjguMDAxIDcyLjI0OWwzNC45OTQgODUuMDc2aC02OS45OXpNOS4xNDkgMTkwLjMzNyAwIDQ1LjE3OSA5Ny42MjcgMHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3MSI+PHRpdGxlPkFuZ3VsYXI8L3RpdGxlPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYW5ndWxhci1hIiB4MT0iMjUuMDcxJSIgeDI9Ijk2LjEzMiUiIHkxPSI5MC45MjklIiB5Mj0iNTUuMTg0JSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iY3VycmVudENvbG9yIi8+PHN0b3Agb2Zmc2V0PSIyNCUiIHN0b3AtY29sb3I9ImN1cnJlbnRDb2xvciIvPjxzdG9wIG9mZnNldD0iMzUuMiUiIHN0b3AtY29sb3I9ImN1cnJlbnRDb2xvciIvPjxzdG9wIG9mZnNldD0iNDkuNCUiIHN0b3AtY29sb3I9ImN1cnJlbnRDb2xvciIvPjxzdG9wIG9mZnNldD0iNzQuNSUiIHN0b3AtY29sb3I9ImN1cnJlbnRDb2xvciIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iY3VycmVudENvbG9yIi8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9ImFuZ3VsYXItYiIgeDE9IjIxLjg2MyUiIHgyPSI2OC4zNjclIiB5MT0iMTIuMDU4JSIgeTI9IjY4LjIxJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iY3VycmVudENvbG9yIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSJjdXJyZW50Q29sb3IiIHN0b3Atb3BhY2l0eT0iMCIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0ibTI1NiA0NS4xNzktOS4yNDQgMTQ1LjE1OEwxNTguMzczIDB6bS02MS4yMTcgMTg3LjY5Ny02Ni43ODIgMzguMTA1LTY2Ljc4NC0zOC4xMDVMNzQuOCAxOTkuOTU4aDEwNi40ek0xMjguMDAxIDcyLjI0OWwzNC45OTQgODUuMDc2aC02OS45OXpNOS4xNDkgMTkwLjMzNyAwIDQ1LjE3OSA5Ny42MjcgMHoiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Im0yNTYgNDUuMTc5LTkuMjQ0IDE0NS4xNThMMTU4LjM3MyAwem0tNjEuMjE3IDE4Ny42OTctNjYuNzgyIDM4LjEwNS02Ni43ODQtMzguMTA1TDc0LjggMTk5Ljk1OGgxMDYuNHpNMTI4LjAwMSA3Mi4yNDlsMzQuOTk0IDg1LjA3NmgtNjkuOTl6TTkuMTQ5IDE5MC4zMzcgMCA0NS4xNzkgOTcuNjI3IDB6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type AngularLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Angular, brand colour #E40035. */
export function AngularLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Angular", style, ...props }: AngularLogoProps) {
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

export default AngularLogo;
