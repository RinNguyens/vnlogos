// XnY logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgzOC44IDM4Ljgpc2NhbGUoMS45NjAyMykiPjxkZWZzPjxtYXNrIGlkPSJ4bnkteG55LWNvaW4iPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0wIDBoODh2ODhIMHoiLz48cGF0aCBkPSJNMjQgMzQuM3EwLTIuNCAxLTQuM2wxMy45IDE0TDU4IDYzcS0yIDEtNC4zIDFIMzQuM3EtMi4zIDAtNC4yLTFhMTAgMTAgMCAwIDEtNi4xLTkuM3ptNi05LjNxMi0xIDQuMy0xaDE5LjRxMi4zIDAgNC4yIDFhMTAgMTAgMCAwIDEgNi4xIDkuM3YxOS40cTAgMi40LTEgNC4zTDQ5LjIgNDR6Ii8+PC9tYXNrPjwvZGVmcz48Y2lyY2xlIGN4PSI0NCIgY3k9IjQ0IiByPSI0NCIgbWFzaz0idXJsKCN4bnkteG55LWNvaW4pIi8+PC9nPjwvc3ZnPgo=";

export type XnyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** XnY, brand colour #000000. */
export function XnyLogo({ size = 48, alt = "XnY", style, ...props }: XnyLogoProps) {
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

export default XnyLogo;
