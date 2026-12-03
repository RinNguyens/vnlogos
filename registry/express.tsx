// Express logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwYTBhMGEiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyLjI2MiAxNi42NjZoMS4xNDZsNi45NzUtOS4zMjVIMTkuMjJ6bTkuNzc4IDEuNDQxdi4wMDRsLTQuMzM0LTUuNzA2LS41NTcuNzQgNC44NzMgNi42ODJILjk0NVY0LjE3M2g5LjUwNWw1LjAyNiA2LjcuNTc0LS43NzItNC4zNzQtNS45MjhoLjAwM2wtLjcxOS0uOTQ1SDB2MTcuNTQ0aDI0ek0xMC45MTcgOC43MDVhMy44IDMuOCAwIDAgMC0xLjI5Mi0xLjE4M3EtLjc5Ni0uNDUtMS45MTYtLjQ1Yy0uNzQ2IDAtMS4zNy4xNC0xLjkwNi40MjRhMy43NiAzLjc2IDAgMCAwLTEuMzEgMS4xMiA0LjkgNC45IDAgMCAwLS43NSAxLjU4MSA3LjE3IDcuMTcgMCAwIDAgMCAzLjY5NmMuMTQ4LjU2Ny40MDIgMS4xMDEuNzUgMS41NzNhMy41IDMuNSAwIDAgMCAxLjMxIDEuMDY2cS44MDMuMzkgMS45MDYuMzg5IDEuNzcgMCAyLjczOS0uODY4Ljk2Ni0uODY3IDEuMzI4LTIuNDU3aC0xLjEzOXEtLjI3MSAxLjA4NC0uOTc3IDEuNzM0LS43MDQuNjUxLTEuOTUyLjY1LS44MTIgMC0xLjM5Mi0uMzQyYTMuMSAzLjEgMCAwIDEtLjk1Ny0uODY5IDMuNSAzLjUgMCAwIDEtLjU1MS0xLjE4MiA1IDUgMCAwIDEtLjE3LTEuMTMzIDkgOSAwIDAgMC0uMDE1LS4yODYgNC41IDQuNSAwIDAgMSAuMDE1LS44MjljLjA0Ny0uNDE4LjE0Ny0uODMuMjk2LTEuMjIzQTMuNyAzLjcgMCAwIDEgNS41NCA5LjA1YTIuOSAyLjkgMCAwIDEgLjkyMi0uNzQycS41NDEtLjI4IDEuMjQ2LS4yOGMuNDcgMCAuODY5LjA5MyAxLjIzLjI4cS41NDEuMjgxLjkyMi43NDIuMzc5LjQ2MS41ODcgMS4wNTd0LjIyNSAxLjI0Nkg1LjYyNWwuMDA0Ljk1N2g2LjE4MmE3LjMgNy4zIDAgMCAwLS4xOC0xLjkyNCA0LjkgNC45IDAgMCAwLS43MTUtMS42OHoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmZmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyLjI2MiAxNi42NjZoMS4xNDZsNi45NzUtOS4zMjVIMTkuMjJ6bTkuNzc4IDEuNDQxdi4wMDRsLTQuMzM0LTUuNzA2LS41NTcuNzQgNC44NzMgNi42ODJILjk0NVY0LjE3M2g5LjUwNWw1LjAyNiA2LjcuNTc0LS43NzItNC4zNzQtNS45MjhoLjAwM2wtLjcxOS0uOTQ1SDB2MTcuNTQ0aDI0ek0xMC45MTcgOC43MDVhMy44IDMuOCAwIDAgMC0xLjI5Mi0xLjE4M3EtLjc5Ni0uNDUtMS45MTYtLjQ1Yy0uNzQ2IDAtMS4zNy4xNC0xLjkwNi40MjRhMy43NiAzLjc2IDAgMCAwLTEuMzEgMS4xMiA0LjkgNC45IDAgMCAwLS43NSAxLjU4MSA3LjE3IDcuMTcgMCAwIDAgMCAzLjY5NmMuMTQ4LjU2Ny40MDIgMS4xMDEuNzUgMS41NzNhMy41IDMuNSAwIDAgMCAxLjMxIDEuMDY2cS44MDMuMzkgMS45MDYuMzg5IDEuNzcgMCAyLjczOS0uODY4Ljk2Ni0uODY3IDEuMzI4LTIuNDU3aC0xLjEzOXEtLjI3MSAxLjA4NC0uOTc3IDEuNzM0LS43MDQuNjUxLTEuOTUyLjY1LS44MTIgMC0xLjM5Mi0uMzQyYTMuMSAzLjEgMCAwIDEtLjk1Ny0uODY5IDMuNSAzLjUgMCAwIDEtLjU1MS0xLjE4MiA1IDUgMCAwIDEtLjE3LTEuMTMzIDkgOSAwIDAgMC0uMDE1LS4yODYgNC41IDQuNSAwIDAgMSAuMDE1LS44MjljLjA0Ny0uNDE4LjE0Ny0uODMuMjk2LTEuMjIzQTMuNyAzLjcgMCAwIDEgNS41NCA5LjA1YTIuOSAyLjkgMCAwIDEgLjkyMi0uNzQycS41NDEtLjI4IDEuMjQ2LS4yOGMuNDcgMCAuODY5LjA5MyAxLjIzLjI4cS41NDEuMjgxLjkyMi43NDIuMzc5LjQ2MS41ODcgMS4wNTd0LjIyNSAxLjI0Nkg1LjYyNWwuMDA0Ljk1N2g2LjE4MmE3LjMgNy4zIDAgMCAwLS4xOC0xLjkyNCA0LjkgNC45IDAgMCAwLS43MTUtMS42OHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuMjYyIDE2LjY2NmgxLjE0Nmw2Ljk3NS05LjMyNUgxOS4yMnptOS43NzggMS40NDF2LjAwNGwtNC4zMzQtNS43MDYtLjU1Ny43NCA0Ljg3MyA2LjY4MkguOTQ1VjQuMTczaDkuNTA1bDUuMDI2IDYuNy41NzQtLjc3Mi00LjM3NC01LjkyOGguMDAzbC0uNzE5LS45NDVIMHYxNy41NDRoMjR6TTEwLjkxNyA4LjcwNWEzLjggMy44IDAgMCAwLTEuMjkyLTEuMTgzcS0uNzk2LS40NS0xLjkxNi0uNDVjLS43NDYgMC0xLjM3LjE0LTEuOTA2LjQyNGEzLjc2IDMuNzYgMCAwIDAtMS4zMSAxLjEyIDQuOSA0LjkgMCAwIDAtLjc1IDEuNTgxIDcuMTcgNy4xNyAwIDAgMCAwIDMuNjk2Yy4xNDguNTY3LjQwMiAxLjEwMS43NSAxLjU3M2EzLjUgMy41IDAgMCAwIDEuMzEgMS4wNjZxLjgwMy4zOSAxLjkwNi4zODkgMS43NyAwIDIuNzM5LS44NjguOTY2LS44NjcgMS4zMjgtMi40NTdoLTEuMTM5cS0uMjcxIDEuMDg0LS45NzcgMS43MzQtLjcwNC42NTEtMS45NTIuNjUtLjgxMiAwLTEuMzkyLS4zNDJhMy4xIDMuMSAwIDAgMS0uOTU3LS44NjkgMy41IDMuNSAwIDAgMS0uNTUxLTEuMTgyIDUgNSAwIDAgMS0uMTctMS4xMzMgOSA5IDAgMCAwLS4wMTUtLjI4NiA0LjUgNC41IDAgMCAxIC4wMTUtLjgyOWMuMDQ3LS40MTguMTQ3LS44My4yOTYtMS4yMjNBMy43IDMuNyAwIDAgMSA1LjU0IDkuMDVhMi45IDIuOSAwIDAgMSAuOTIyLS43NDJxLjU0MS0uMjggMS4yNDYtLjI4Yy40NyAwIC44NjkuMDkzIDEuMjMuMjhxLjU0MS4yODEuOTIyLjc0Mi4zNzkuNDYxLjU4NyAxLjA1N3QuMjI1IDEuMjQ2SDUuNjI1bC4wMDQuOTU3aDYuMTgyYTcuMyA3LjMgMCAwIDAtLjE4LTEuOTI0IDQuOSA0LjkgMCAwIDAtLjcxNS0xLjY4eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type ExpressLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Express, brand colour #0A0A0A. */
export function ExpressLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Express", style, ...props }: ExpressLogoProps) {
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

export default ExpressLogo;
