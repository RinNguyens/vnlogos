// Travix logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9InRyYXZpeC1hIiB4MT0iMjU2IiB4Mj0iMjU2IiB5MT0iMCIgeTI9IjUxMiIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzAxMDEwMSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzAxMmUyYSIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxyZWN0IHdpZHRoPSI1MTIiIGhlaWdodD0iNTEyIiBmaWxsPSJ1cmwoI3RyYXZpeC1hKSIgcng9IjExMiIvPjxwYXRoIGZpbGw9IiMyZWQzY2QiIGQ9Ik0yODAuMSAyMTkuOGMtMS4zIDIuNy0uMSAyLjMtMy4zIDVsLTcwLjUgNTkuN2EyNyAyNyAwIDAgMC04LjggMTcuNnY4Ny41YzAgNy44IDguMiAxMy4yIDE1LjQgMTMuMmg3NS42YzcuMiAwIDE1LjUtNS40IDE1LjUtMTMuMVYyMjQuNGMwLTYuNCA5LTEyLjMgMTUtMTIuM2g4OC45YzYuMSAwIDEzLjItNi41IDEzLjItMTN2LTUyLjVjMC0xOC45LTMyLjUtMTUuMy00My40LTUuOGwtNTkuOSA1MS42Yy01LjIgNC41LTkuMyAxLjctMTMuOC0xLjN2LTM5YzAtMTAuOS0xMy4yLTE5LTIzLjMtMTlIMTE3LjVjLTcuNSAwLTE1LjYgNS41LTE1LjYgMTMuNnY1Mi42YzAgNyA3LjQgMTIuOCAxNC4xIDEyLjhoMTU2LjFjNi4xIDAgNyAzLjMgOCA3LjciLz48L3N2Zz4K";

export type TravixLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Travix, brand colour #2ED3CD. */
export function TravixLogo({ size = 48, alt = "Travix", style, ...props }: TravixLogoProps) {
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

export default TravixLogo;
