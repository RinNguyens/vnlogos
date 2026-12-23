// The Graph logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9InRoZS1ncmFwaC1nMCIgeDE9IjYzLjQiIHgyPSItODcuNCIgeTE9Ii03NS42IiB5Mj0iMTA0LjIiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiM2MjNmY2UiLz48c3RvcCBvZmZzZXQ9Ii4yIiBzdG9wLWNvbG9yPSIjNGIyYWFjIi8+PHN0b3Agb2Zmc2V0PSIuNCIgc3RvcC1jb2xvcj0iIzNkMjM5MCIvPjxzdG9wIG9mZnNldD0iLjYiIHN0b3AtY29sb3I9IiMzNzM1OTYiLz48c3RvcCBvZmZzZXQ9Ii44IiBzdG9wLWNvbG9yPSIjM2U1YmMxIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjNDc3Y2U2Ii8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI1IiByPSIxMjUiIGZpbGw9InVybCgjdGhlLWdyYXBoLWcwKSIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xMjIuMSAxNTguN2E0OS43IDQ5LjcgMCAwIDEtNDkuOC00OS41QTQ5LjcgNDkuNyAwIDAgMSAxMjIgNTkuN2E0OS43IDQ5LjcgMCAwIDEgNDkuOSA0OS41IDQ5LjcgNDkuNyAwIDAgMS00OS45IDQ5LjVtMC04Mi41YTMzIDMzIDAgMCAwLTMzLjIgMzNjMCAxOC4yIDE0LjkgMzMgMzMuMiAzM2EzMyAzMyAwIDAgMCAzMy4yLTMzYzAtMTguMi0xNC45LTMzLTMzLjItMzNtMTQuMiAxMjkuNiAzMy4yLTMzYTggOCAwIDAgMCAwLTExLjcgOC4zIDguMyAwIDAgMC0xMS43IDBsLTMzLjMgMzNhOC4zIDguMyAwIDEgMCAxMS43IDExLjdtNDQtMTQ3LjdhMTAgMTAgMCAwIDAtMTAgOS45IDEwIDEwIDAgMCAwIDIwIDAgMTAgMTAgMCAwIDAtMTAtMTAiLz48L3N2Zz4K";

export type TheGraphLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** The Graph, brand colour #3F2593. */
export function TheGraphLogo({ size = 48, alt = "The Graph", style, ...props }: TheGraphLogoProps) {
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

export default TheGraphLogo;
