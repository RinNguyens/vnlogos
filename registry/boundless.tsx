// Boundless logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImJvdW5kbGVzcy1nMCIgeDE9IjEzNC45IiB4Mj0iLTExMyIgeTE9Ii0xMTMuMiIgeTI9Ijk0LjgiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNlOWViZTkiLz48c3RvcCBvZmZzZXQ9Ii4yIiBzdG9wLWNvbG9yPSIjZjdmMmU5Ii8+PHN0b3Agb2Zmc2V0PSIuNCIgc3RvcC1jb2xvcj0iI2YzZjRmNCIvPjxzdG9wIG9mZnNldD0iLjYiIHN0b3AtY29sb3I9IiNmMGVkZTUiLz48c3RvcCBvZmZzZXQ9Ii44IiBzdG9wLWNvbG9yPSIjZjVmM2VmIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZWVlZGU3Ii8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0idXJsKCNib3VuZGxlc3MtZzApIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBkPSJNOTcgNjMuNWE3MiA3MiAwIDAgMC00MC4yIDE1LjggNTYgNTYgMCAwIDAtMjEuNCAzNi40Yy0uNSAzLjEtLjUgNC43IDAgNmE3IDcgMCAwIDAgMy42IDNxMS4xLjMgMTguMS4zbDE3LjMtLjEuMS01LjhjLjMtMTEgMS4yLTE2LjYgMy40LTIzLjYgNS4zLTE2IDE3LjItMjMuNyAzMS4xLTIwIDkuNyAyLjcgMTguNCAxMyAyMi44IDI3LjNsMS4yIDMuN2EyNiAyNiAwIDAgMCAxOC40IDE3LjdsMi41LjYgMTAuMi4yIDEwLjgtLjFjLjctLjIuOC0xLjQuMy02YTU2IDU2IDAgMCAwLTIxLTM5LjggNzEgNzEgMCAwIDAtMzUtMTUgMTE5IDExOSAwIDAgMC0yMi4yLS42bS0yMi4zIDYxLjdhNTggNTggMCAwIDAgMy42IDIxbDEgMi43YTYzIDYzIDAgMCAwIDMzLjcgMzIgNzUgNzUgMCAwIDAgMjkuOSA1LjhjMTcuOC4zIDMyLjItMy40IDQ0LjgtMTEuN2E1OSA1OSAwIDAgMCAyNy40LTQxLjdjLjYtNC4yLS4yLTYuNC0zLTcuN2wtMS4zLS42aC0xNy4yYy05LjMgMC0xNy4yIDAtMTcuNC4yLS40IDAtLjQuOC0uNCA0LjkgMCA0LjktLjMgOC41LTEgMTMuMy0yLjYgMTkuMi0xMS40IDMwLjctMjQuNCAzMS44cS0xNy45IDEuNS0yOC4yLTE5Yy0yLTMuOS0zLjMtNy00LjItMTAuNGEyNiAyNiAwIDAgMC0yMS4yLTIwLjRjLTIuMy0uNC0yMS45LS42LTIyLjItLjIiLz48L3N2Zz4K";

export type BoundlessLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Boundless, brand colour #F1EFE8. */
export function BoundlessLogo({ size = 48, alt = "Boundless", style, ...props }: BoundlessLogoProps) {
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

export default BoundlessLogo;
