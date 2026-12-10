// Google Pay logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM0Mjg1ZjQiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTMuOTYzIDcuMjM1QTMuOTYgMy45NiAwIDAgMCAuNDIyIDkuNDE5YTMuOTYgMy45NiAwIDAgMCAwIDMuNTU5IDMuOTYgMy45NiAwIDAgMCAzLjU0MSAyLjE4NGMxLjA3IDAgMS45Ny0uMzUyIDIuNjI3LS45NTcuNzQ4LS42OSAxLjE4LTEuNzEgMS4xOC0yLjkxNmE1IDUgMCAwIDAtLjA3LS44MDZIMy45NjR2MS41MjZoMi4xNGExLjg0IDEuODQgMCAwIDEtLjc5IDEuMjA1Yy0uMzU2LjI0MS0uODE0LjM3OS0xLjM1LjM3OS0xLjAzNCAwLTEuOTExLS42OTctMi4yMjUtMS42MzZhMi4zOCAyLjM4IDAgMCAxIDAtMS41MTdjLjMxNC0uOTQgMS4xOTEtMS42MzYgMi4yMjUtMS42MzZhMi4xNSAyLjE1IDAgMCAxIDEuNTIuNTk0bDEuMTMyLTEuMTNhMy44IDMuOCAwIDAgMC0yLjY1Mi0xLjAzM3ptNi41MDEuNTV2Ni45aC44ODZWMTEuODloMS40NjVxLjkwNCAwIDEuNTIyLS41ODhhMS45MSAxLjkxIDAgMCAwIC42MzUtMS40NjQgMS45MiAxLjkyIDAgMCAwLS42MzUtMS40NTYgMi4xMyAyLjEzIDAgMCAwLTEuNTIyLS41OTh6bTIuNDI3Ljg1YTEuMTYgMS4xNiAwIDAgMSAuODIzLjM2NSAxLjE3NiAxLjE3NiAwIDAgMSAwIDEuNjg2IDEuMTcgMS4xNyAwIDAgMS0uODc3LjM1N0gxMS4zNVY4LjYzNXptNC4xMjQgMS4xNzVxLTEuMjYyIDAtMS45MDcuOTI1bC43ODEuNDkxcS40MzItLjYyNiAxLjE3NS0uNjI2YTEuMjUgMS4yNSAwIDAgMSAuODU2LjMyMyAxIDEgMCAwIDEgLjM2Ni43ODV2LjIwMnEtLjUxLS4yOS0xLjMtLjI4OS0uOTI2IDAtMS40NzkuNDM0LS41NTUuNDMyLS41NTQgMS4xNjVhMS40OCAxLjQ4IDAgMCAwIC41MjUgMS4xNTZxLjUyNS40NjMgMS4zMDUuNDYzLjkxNSAwIDEuNDY1LS44MWguMDM4di42NTVoLjg0OHYtMi45MDlxMC0uOTE1LS41NjgtMS40NC0uNTctLjUyNS0xLjU1MS0uNTI1bTIuMjYzLjE1NCAxLjk0NiA0LjQyMi0xLjA5OCAyLjM4aC45MTVMMjQgOS45NjNoLS45NjVsLTEuMzY4IDMuMzkxaC0uMDJsLTEuNDA2LTMuMzl6bS0yLjE0NiAyLjM2OHEuNzQxIDAgMS4xNTYuMzMgMCAuNTU4LS40NC45NzNhMS40IDEuNCAwIDAgMS0uOTk3LjQxNCAxLjA4IDEuMDggMCAwIDEtLjY5LS4yMzIuNzEuNzEgMCAwIDEtLjI5My0uNTc4cTAtLjM4My4zNjMtLjY0Ny4zNi0uMjYuOS0uMjZaIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMy45NjMgNy4yMzVBMy45NiAzLjk2IDAgMCAwIC40MjIgOS40MTlhMy45NiAzLjk2IDAgMCAwIDAgMy41NTkgMy45NiAzLjk2IDAgMCAwIDMuNTQxIDIuMTg0YzEuMDcgMCAxLjk3LS4zNTIgMi42MjctLjk1Ny43NDgtLjY5IDEuMTgtMS43MSAxLjE4LTIuOTE2YTUgNSAwIDAgMC0uMDctLjgwNkgzLjk2NHYxLjUyNmgyLjE0YTEuODQgMS44NCAwIDAgMS0uNzkgMS4yMDVjLS4zNTYuMjQxLS44MTQuMzc5LTEuMzUuMzc5LTEuMDM0IDAtMS45MTEtLjY5Ny0yLjIyNS0xLjYzNmEyLjM4IDIuMzggMCAwIDEgMC0xLjUxN2MuMzE0LS45NCAxLjE5MS0xLjYzNiAyLjIyNS0xLjYzNmEyLjE1IDIuMTUgMCAwIDEgMS41Mi41OTRsMS4xMzItMS4xM2EzLjggMy44IDAgMCAwLTIuNjUyLTEuMDMzem02LjUwMS41NXY2LjloLjg4NlYxMS44OWgxLjQ2NXEuOTA0IDAgMS41MjItLjU4OGExLjkxIDEuOTEgMCAwIDAgLjYzNS0xLjQ2NCAxLjkyIDEuOTIgMCAwIDAtLjYzNS0xLjQ1NiAyLjEzIDIuMTMgMCAwIDAtMS41MjItLjU5OHptMi40MjcuODVhMS4xNiAxLjE2IDAgMCAxIC44MjMuMzY1IDEuMTc2IDEuMTc2IDAgMCAxIDAgMS42ODYgMS4xNyAxLjE3IDAgMCAxLS44NzcuMzU3SDExLjM1VjguNjM1em00LjEyNCAxLjE3NXEtMS4yNjIgMC0xLjkwNy45MjVsLjc4MS40OTFxLjQzMi0uNjI2IDEuMTc1LS42MjZhMS4yNSAxLjI1IDAgMCAxIC44NTYuMzIzIDEgMSAwIDAgMSAuMzY2Ljc4NXYuMjAycS0uNTEtLjI5LTEuMy0uMjg5LS45MjYgMC0xLjQ3OS40MzQtLjU1NS40MzItLjU1NCAxLjE2NWExLjQ4IDEuNDggMCAwIDAgLjUyNSAxLjE1NnEuNTI1LjQ2MyAxLjMwNS40NjMuOTE1IDAgMS40NjUtLjgxaC4wMzh2LjY1NWguODQ4di0yLjkwOXEwLS45MTUtLjU2OC0xLjQ0LS41Ny0uNTI1LTEuNTUxLS41MjVtMi4yNjMuMTU0IDEuOTQ2IDQuNDIyLTEuMDk4IDIuMzhoLjkxNUwyNCA5Ljk2M2gtLjk2NWwtMS4zNjggMy4zOTFoLS4wMmwtMS40MDYtMy4zOXptLTIuMTQ2IDIuMzY4cS43NDEgMCAxLjE1Ni4zMyAwIC41NTgtLjQ0Ljk3M2ExLjQgMS40IDAgMCAxLS45OTcuNDE0IDEuMDggMS4wOCAwIDAgMS0uNjktLjIzMi43MS43MSAwIDAgMS0uMjkzLS41NzhxMC0uMzgzLjM2My0uNjQ3LjM2LS4yNi45LS4yNloiLz48L3N2Zz4K\") center / contain no-repeat";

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
