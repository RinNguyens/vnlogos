// React Hook Form logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9Ii0xLjk5IC0xLjk5IDE1My45NyAxNTMuOTciPjx0aXRsZT5SZWFjdCBIb29rIEZvcm08L3RpdGxlPjxyZWN0IHg9IjEiIHk9IjEiIHdpZHRoPSIxNDgiIGhlaWdodD0iMTQ4IiByeD0iMzUiIGZpbGw9IiNGRkZGRkYiLz48cmVjdCB4PSIxMCIgeT0iMTAiIHdpZHRoPSIxMzAiIGhlaWdodD0iMTMwIiByeD0iMjciIGZpbGw9IiNFQzU5OTAiLz48cmVjdCB4PSIzNiIgeT0iNDMiIHdpZHRoPSI3OCIgaGVpZ2h0PSI3OCIgcng9IjEzIiBzdHJva2U9IiNGRkZGRkYiIHN0cm9rZS13aWR0aD0iNS41Ii8+PHBhdGggZD0iTTYzIDQ0di0zYTEyIDEyIDAgMCAxIDI0IDB2M2g1djhhNyA3IDAgMCAxLTcgN0g2NWE3IDcgMCAwIDEtNy03di04aDVaIiBmaWxsPSIjRUM1OTkwIiBzdHJva2U9IiNGRkZGRkYiIHN0cm9rZS13aWR0aD0iNS41IiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+PHBhdGggZD0iTTUyIDc5aDE3bTEyIDBoMTdNNTIgMTAwaDE3bTEyIDBoMTciIHN0cm9rZT0iI0ZGRkZGRiIgc3Ryb2tlLXdpZHRoPSI1LjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjwvc3ZnPg==";

export type ReactHookFormLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** React Hook Form, brand colour #EC5990. */
export function ReactHookFormLogo({ size = 48, alt = "React Hook Form", style, ...props }: ReactHookFormLogoProps) {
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

export default ReactHookFormLogo;
