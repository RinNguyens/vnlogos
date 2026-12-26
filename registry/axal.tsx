// Axal logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImF4YWwtYSIgeDE9IjI1NiIgeDI9IjI1NiIgeTE9IjAiIHkyPSI1MTIiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiM5YWQ3NzQiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM3NWJhNTEiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgZmlsbD0idXJsKCNheGFsLWEpIiByeD0iMTEyIi8+PHBhdGggZmlsbD0iI2Y2ZjVmMyIgZD0iTTI0Ni4yIDk2LjUgMTIyLjYgMjk3LjZsNjQuMSAxMDQuMmgxOS4xbDQ5LjktODEuMiAyMi4xIDM1LjggMjcuOSA0NS40aDE5bDY0LjEtMTA0LjJMMjY1LjMgOTYuNXptOS41IDMwLjggNDUuMyA3My42LTQ1LjMgNzMuNy00NS4zLTczLjd6bS0xNC4xIDE3MC4zLTQ1LjMgNzMuOC00NS40LTczLjggMTEuMy0xOC4zIDM0LjEtNTUuNHptMTE4LjkgMC00NS4zIDczLjgtNDUuMy03My44IDM3LjMtNjAuNiA4LTEzLjF6Ii8+PC9zdmc+Cg==";

export type AxalLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Axal, brand colour #75BA51. */
export function AxalLogo({ size = 48, alt = "Axal", style, ...props }: AxalLogoProps) {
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

export default AxalLogo;
