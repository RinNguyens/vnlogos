// Initia logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImluaXRpYS1jIj48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIvPjwvY2xpcFBhdGg+PC9kZWZzPjxjaXJjbGUgY3g9IjEyNSIgY3k9IjEyNSIgcj0iMTI1IiBmaWxsPSIjZmZmIi8+PGcgY2xpcC1wYXRoPSJ1cmwoI2luaXRpYS1jKSI+PHBhdGggZD0iTTk1LjYgNTUuOHYyMC44bDIuMy44YzguMyAyLjggMTQgOS4zIDE1LjQgMTcuOC42IDMuMS43IDU3LjcuMSA2MWEyMyAyMyAwIDAgMS0xNS43IDE4LjJxLTEuNS40LTEuOS43Yy0uMi4yLS4zIDIuNS0uMiAxMC42djEwLjRoLjlhNDQgNDQgMCAwIDAgMjUuNS0xMi44bDIuMi0yIDIuNyAyLjZhNDMgNDMgMCAwIDAgMjUgMTJoLjd2LTEwLjRjMC05IDAtMTAuMy0uMy0xMC41bC0yLjItLjdjLTgtMi42LTEzLjctOS4zLTE1LjItMTgtLjYtMy4yLS42LTU3LjcgMC02MC45IDEuNS04LjcgNy0xNS4yIDE1LjUtMThsMi4yLS44LjEtMTAuMy0uMS0xMC42Yy0uMy0uMi0zLjguNC02LjMgMUE0NSA0NSAwIDAgMCAxMjUuNiA2OWwtMS40IDEuNS0yLjgtMi43YTQ0IDQ0IDAgMCAwLTI1LjItMTIuMnEtLjQgMC0uNi4yIi8+PC9nPjwvc3ZnPgo=";

export type InitiaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Initia, brand colour #FFFFFF. */
export function InitiaLogo({ size = 48, alt = "Initia", style, ...props }: InitiaLogoProps) {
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

export default InitiaLogo;
