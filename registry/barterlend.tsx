// BarterLend logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjUwIDYgMzkwIDUwMCI+PHBhdGggZmlsbD0iI2ZmOGQxZiIgZD0iTTE1OS45IDI3LjdoLTM4LjVjLTMuOSAwLTE5LjEgMy4xLTIyLjQgNS0yNS43IDE0LjYtMjcuMyAzMC42LTI3LjMgNTcuOHYyNjguMmMwIDIxLjggNS4xIDQxLjUgMjguNCA0Ny41IDE1LjEgMy45IDI4LTUuMSAzNy45LTE1LjZsMTIuOS0xMy41IDI4LjQtMzIuNyAxMC44LTEyLjcgMTQuMy0xNmMxNS44LTE3LjcgMjAuNi0yNS44IDIwLjYtNDkuOVY4M2E1NyA1NyAwIDAgMC0xMi44LTM4LjhjLTE1LjQtMTYuNS0zMS0xNi41LTUyLjMtMTYuNW0xODAuNS0uMS0zNC4zLjFhNTMgNTMgMCAwIDAtMzIuOSAxMS42Yy0xNS4xIDEyLjktMTcuNCAyNS0xNy40IDQ0LjF2MTYwLjNjMCAzMC42IDE3LjggNTMuNCA0OS42IDUzLjRoNDQuMWMyMy43IDAgMzguMyAxLjIgNTQuOS0xOC43IDYtNy4zIDEwLjItMjAuMiAxMC4yLTI5LjdWNzcuOWE0OC4zIDQ4LjMgMCAwIDAtNDYuOS00OS44em0tNzguOSAyOTQuNmE0NyA0NyAwIDAgMC0zOS40IDE3LjFMMjA3LjMgMzU1bC02IDYuOC0yNC40IDI2LjUtMTQuMiAxNi4yYy04IDkuMi0xNS41IDIxLjktMTIuOCAzNC41IDQuNSAyMC40IDE4LjQgMjcuOSAzOC4xIDI5bDE0LjcuOCAxOC4yLjIgMTQ1LjYtLjFhNDkgNDkgMCAwIDAgNDguMi00Ny4zdi00OWMwLTI4LjMtMjAuMi01MC40LTQ4LjktNTAuNHoiLz48L3N2Zz4K";

export type BarterlendLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** BarterLend, brand colour #FF8D1F. */
export function BarterlendLogo({ size = 48, alt = "BarterLend", style, ...props }: BarterlendLogoProps) {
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

export default BarterlendLogo;
