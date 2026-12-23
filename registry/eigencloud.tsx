// EigenCloud logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImVpZ2VuY2xvdWQtZzAiIHgxPSIyMzQuNyIgeDI9Ii0zMy45IiB5MT0iLTQxLjQiIHkyPSI2IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMDgwNzgwIi8+PHN0b3Agb2Zmc2V0PSIuMiIgc3RvcC1jb2xvcj0iIzBhMDQ3ZSIvPjxzdG9wIG9mZnNldD0iLjQiIHN0b3AtY29sb3I9IiMwNjAzNmIiLz48c3RvcCBvZmZzZXQ9Ii42IiBzdG9wLWNvbG9yPSIjMDQwMzY1Ii8+PHN0b3Agb2Zmc2V0PSIuOCIgc3RvcC1jb2xvcj0iIzAyMDM0NSIvPjxzdG9wIG9mZnNldD0iMSIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9InVybCgjZWlnZW5jbG91ZC1nMCkiIGQ9Ik0wIDBoMjUwdjI1MEgweiIvPjxwYXRoIGZpbGw9IiNmZmYiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTk1LjUgMTI1VjQ2LjNINTYuMnYxNTcuNGg5OC4zdi0zOS40aC0xOS43VjEyNWgxOS43VjQ2LjNIMTE2VjY2aDE4Ljh2NTloLTE5LjZ2MzkuM0g5NS41em03OC43IDBWODUuN2gxOS42VjQ2LjNoLTE5LjZ2MzkuNGgtMTkuN1YxMjV6bTAgNzguN3YtMzkuNGgtMTkuN3YzOS40eiIgY2xpcC1ydWxlPSJldmVub2RkIi8+PC9zdmc+Cg==";

export type EigencloudLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** EigenCloud, brand colour #09057E. */
export function EigencloudLogo({ size = 48, alt = "EigenCloud", style, ...props }: EigencloudLogoProps) {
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

export default EigencloudLogo;
