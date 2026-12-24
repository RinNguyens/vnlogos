// ComfyUI logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9Ii0wLjk3IC0wLjk3IDQ5Ljk0IDQ5Ljk0Ij48dGl0bGU+Q29tZnlVSTwvdGl0bGU+PHBhdGggZmlsbD0iIzIxMTkyNyIgZD0iTTAgMGg0OHY0OEgweiIvPjxwYXRoIGZpbGw9IiNmMmZmNTkiIGQ9Ik0zMS4wMSAzMC40OGExLjcgMS43IDAgMCAwLTEuNi0yLjE3aC03LjU1YS43My43MyAwIDAgMS0uNy0uOTRsMi4wMy03LjExYS43NC43NCAwIDAgMSAuNy0uNTRsNy41Ny0uMDFjMS42IDAgMi45NC0xLjA4IDMuMzUtMi41NmwxLjEzLTMuOTZxLjA2LS4yMi4wNi0uNDVjMC0uOTItLjc1LTEuNjgtMS42Ny0xLjY4aC05LjE2YTMuNSAzLjUgMCAwIDAtMy4zNCAyLjU0bC0uNzcgMi43YS43NC43NCAwIDAgMS0uNy41M2gtMi4yYTMuNSAzLjUgMCAwIDAtMy4zMyAyLjVsLTIuNzcgOS43MXEtLjA2LjIyLS4wNi40NmMwIC45My43NSAxLjY5IDEuNjggMS42OWgyLjE2YS43NC43NCAwIDAgMSAuNzEuOTRsLS43NyAyLjY4cS0uMDUuMjItLjA2LjQ0YzAgLjkzLjc1IDEuNjkgMS42OCAxLjY5bDkuMTUtLjAxYzEuNiAwIDIuOTQtMS4wOCAzLjM1LTIuNTV6Ii8+PC9zdmc+Cg==";

export type ComfyuiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** ComfyUI, brand colour #211927. */
export function ComfyuiLogo({ size = 48, alt = "ComfyUI", style, ...props }: ComfyuiLogoProps) {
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

export default ComfyuiLogo;
