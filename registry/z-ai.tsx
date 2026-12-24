// Z.ai logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbDpzcGFjZT0icHJlc2VydmUiIHZpZXdCb3g9IjAuNjEgMC42MSAyOC43OCAyOC43OCI+PHRpdGxlPlouYWk8L3RpdGxlPjxwYXRoIGZpbGw9IiMyZDJkMmQiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2Utd2lkdGg9Ii42MyIgZD0iTTI0LjUxIDI4LjUxSDUuNDlhNCA0IDAgMCAxLTQtNFY1LjQ5YTQgNCAwIDAgMSA0LTRoMTkuMDNhNCA0IDAgMCAxIDQgNHYxOS4wM2E0IDQgMCAwIDEtNC4wMSAzLjk5eiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Im0xNS40NyA3LjEtMS4zIDEuODVjLS4yLjI5LS41NC40Ny0uOS40N2gtNy4xVjcuMDljLS4wMS4wMSA5LjMuMDEgOS4zLjAxbTguODMgMEwxMy4xNCAyMi45MUg1LjdMMTYuODYgNy4xem0tOS43NyAxNS44MSAxLjMxLTEuODZjLjItLjI5LjU0LS40Ny45LS40N2g3LjA5djIuMzN6Ii8+PC9zdmc+Cg==";

export type ZAiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Z.ai, brand colour #2D2D2D. */
export function ZAiLogo({ size = 48, alt = "Z.ai", style, ...props }: ZAiLogoProps) {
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

export default ZAiLogo;
