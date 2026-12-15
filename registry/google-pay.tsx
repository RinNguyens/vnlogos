// Google Pay logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM0Mjg1ZjQiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTMuOTYzIDcuMjM1QTMuOTYgMy45NiAwIDAgMCAuNDIyIDkuNDE5YTMuOTYgMy45NiAwIDAgMCAwIDMuNTU5IDMuOTYgMy45NiAwIDAgMCAzLjU0MSAyLjE4NGMxLjA3IDAgMS45Ny0uMzUyIDIuNjI3LS45NTcuNzQ4LS42OSAxLjE4LTEuNzEgMS4xOC0yLjkxNmE1IDUgMCAwIDAtLjA3LS44MDZIMy45NjR2MS41MjZoMi4xNGExLjg0IDEuODQgMCAwIDEtLjc5IDEuMjA1Yy0uMzU2LjI0MS0uODE0LjM3OS0xLjM1LjM3OS0xLjAzNCAwLTEuOTExLS42OTctMi4yMjUtMS42MzZhMi4zOCAyLjM4IDAgMCAxIDAtMS41MTdjLjMxNC0uOTQgMS4xOTEtMS42MzYgMi4yMjUtMS42MzZhMi4xNSAyLjE1IDAgMCAxIDEuNTIuNTk0bDEuMTMyLTEuMTNhMy44IDMuOCAwIDAgMC0yLjY1Mi0xLjAzM3ptNi41MDEuNTV2Ni45aC44ODZWMTEuODloMS40NjVxLjkwNCAwIDEuNTIyLS41ODhhMS45MSAxLjkxIDAgMCAwIC42MzUtMS40NjQgMS45MiAxLjkyIDAgMCAwLS42MzUtMS40NTYgMi4xMyAyLjEzIDAgMCAwLTEuNTIyLS41OTh6bTIuNDI3Ljg1YTEuMTYgMS4xNiAwIDAgMSAuODIzLjM2NSAxLjE3NiAxLjE3NiAwIDAgMSAwIDEuNjg2IDEuMTcgMS4xNyAwIDAgMS0uODc3LjM1N0gxMS4zNVY4LjYzNXptNC4xMjQgMS4xNzVxLTEuMjYyIDAtMS45MDcuOTI1bC43ODEuNDkxcS40MzItLjYyNiAxLjE3NS0uNjI2YTEuMjUgMS4yNSAwIDAgMSAuODU2LjMyMyAxIDEgMCAwIDEgLjM2Ni43ODV2LjIwMnEtLjUxLS4yOS0xLjMtLjI4OS0uOTI2IDAtMS40NzkuNDM0LS41NTUuNDMyLS41NTQgMS4xNjVhMS40OCAxLjQ4IDAgMCAwIC41MjUgMS4xNTZxLjUyNS40NjMgMS4zMDUuNDYzLjkxNSAwIDEuNDY1LS44MWguMDM4di42NTVoLjg0OHYtMi45MDlxMC0uOTE1LS41NjgtMS40NC0uNTctLjUyNS0xLjU1MS0uNTI1bTIuMjYzLjE1NCAxLjk0NiA0LjQyMi0xLjA5OCAyLjM4aC45MTVMMjQgOS45NjNoLS45NjVsLTEuMzY4IDMuMzkxaC0uMDJsLTEuNDA2LTMuMzl6bS0yLjE0NiAyLjM2OHEuNzQxIDAgMS4xNTYuMzMgMCAuNTU4LS40NC45NzNhMS40IDEuNCAwIDAgMS0uOTk3LjQxNCAxLjA4IDEuMDggMCAwIDEtLjY5LS4yMzIuNzEuNzEgMCAwIDEtLjI5My0uNTc4cTAtLjM4My4zNjMtLjY0Ny4zNi0uMjYuOS0uMjZaIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMy45NiA3LjI0QTQgNCAwIDAgMCAuNDIgOS40MmE0IDQgMCAwIDAgMCAzLjU2IDQgNCAwIDAgMCAzLjU0IDIuMTggMy44IDMuOCAwIDAgMCAyLjYzLS45NSA0IDQgMCAwIDAgMS4xOC0yLjkyIDUgNSAwIDAgMC0uMDctLjhIMy45NlYxMkg2LjFhMS44IDEuOCAwIDAgMS0uNzkgMS4ycS0uNTMuMzctMS4zNS4zOGMtMS4wMyAwLTEuOS0uNy0yLjIyLTEuNjNhMi40IDIuNCAwIDAgMSAwLTEuNTJBMi40IDIuNCAwIDAgMSAzLjk2IDguOGEyLjIgMi4yIDAgMCAxIDEuNTIuNmwxLjE0LTEuMTNhMy44IDMuOCAwIDAgMC0yLjY2LTEuMDNtNi41LjU1djYuOWguODl2LTIuOGgxLjQ3cS45IDAgMS41Mi0uNTlhMiAyIDAgMCAwIC42My0xLjQ2IDIgMiAwIDAgMC0uNjMtMS40NiAyIDIgMCAwIDAtMS41Mi0uNnptMi40My44NWExLjIgMS4yIDAgMCAxIC44Mi4zNiAxLjIgMS4yIDAgMCAxIDAgMS42OSAxLjIgMS4yIDAgMCAxLS44Ny4zNWgtMS40OXYtMi40em00LjEyIDEuMTdxLTEuMjYgMC0xLjkuOTNsLjc4LjQ5cS40My0uNjMgMS4xNy0uNjNhMS4zIDEuMyAwIDAgMSAuODYuMzIgMSAxIDAgMCAxIC4zNy43OXYuMnEtLjUxLS4yOS0xLjMtLjI5LS45MyAwLTEuNDguNDQtLjU2LjQzLS41NiAxLjE2YTEuNSAxLjUgMCAwIDAgLjUzIDEuMTZxLjUyLjQ2IDEuMy40Ni45MiAwIDEuNDctLjgxaC4wNHYuNjVoLjg0di0yLjlxMC0uOTItLjU2LTEuNDRRMTggOS44IDE3IDkuOG0yLjI3LjE1IDEuOTQgNC40My0xLjEgMi4zOGguOTJMMjQgOS45N2gtLjk2bC0xLjM3IDMuMzhoLS4wMmwtMS40LTMuMzl6bS0yLjE1IDIuMzdxLjc0IDAgMS4xNi4zMyAwIC41Ni0uNDQuOThhMS40IDEuNCAwIDAgMS0xIC40IDEgMSAwIDAgMS0uNjktLjIyLjcuNyAwIDAgMS0uMy0uNThxMC0uMzguMzctLjY1LjM2LS4yNi45LS4yNiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type GooglePayLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Google Pay, brand colour #4285F4. */
export function GooglePayLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Google Pay", style, ...props }: GooglePayLogoProps) {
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

export default GooglePayLogo;
