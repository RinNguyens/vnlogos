// Multipli logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii02IDMyIDYwNSAzMzYiPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0ibXVsdGlwbGktYSIgeDE9IjExOCIgeTE9IjE2MCIgeDI9IjY2IiB5Mj0iMzUwIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjZmZmIi8+PHN0b3Agb2Zmc2V0PSIwLjM1IiBzdG9wLWNvbG9yPSIjQzRDNEM0Ii8+PHN0b3Agb2Zmc2V0PSIwLjc1IiBzdG9wLWNvbG9yPSIjM0EzQTNBIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMDUwNTA1Ii8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PGcgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTIxMTExIiBzdHJva2Utd2lkdGg9IjM4IiBzdHJva2UtbGluZWNhcD0icm91bmQiPjxwYXRoIHN0cm9rZT0idXJsKCNtdWx0aXBsaS1hKSIgc3Ryb2tlLXdpZHRoPSIzNiIgZD0iTTExMiAxNzVMNjkgMzQ1Ii8+PGNpcmNsZSBjeD0iMTEyIiBjeT0iMjA5IiByPSI3NCIvPjxwYXRoIHN0cm9rZS1saW5lY2FwPSJidXR0IiBkPSJNMTI5LjUwMCAxNDBBMTA4IDEwOCAwIDAgMSAzMzggMTc1LjUwMCIvPjxwYXRoIGQ9Ik0zMzggMzE4VjE3NS41MDBBMTA4IDEwOCAwIDAgMSA1NTQgMTc1LjUwMFYzMTgiLz48L2c+PC9zdmc+";

export type MultipliLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Multipli, brand colour #050505. */
export function MultipliLogo({ size = 48, alt = "Multipli", style, ...props }: MultipliLogoProps) {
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

export default MultipliLogo;
