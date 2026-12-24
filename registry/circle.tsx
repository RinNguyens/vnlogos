// Circle logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9Ii01LjE5IC01LjE5IDI2Ni4zNyAyNjYuMzciPjx0aXRsZT5DaXJjbGU8L3RpdGxlPjxwYXRoIGZpbGw9InVybCgjY2lyY2xlLWEpIiBkPSJtMjM5LjE3IDY0LjUyLTUuNTUtOS43YTUuNjggNS42OCAwIDAgMC04Ljk1LTEuMkwyMTEuOTkgNjYuM2E1LjcgNS43IDAgMCAwLS43IDcuMjFBOTkuNTggOTkuNTggMCAwIDEgODEuMzQgMjE1Ljk3bDIxLjQ4LTIxLjQ3QTcxLjA4IDcxLjA4IDAgMCAwIDE5MS45OCA5N2E1LjcgNS43IDAgMCAwLTkuMS0xLjUyTDE3MCAxMDguMzZhNS43IDUuNyAwIDAgMC0xLjUyIDUuMzFsMS4wOCA0LjYyYTQyLjY1IDQyLjY1IDAgMCAxLTYyLjY1IDQ2LjhsLTUuNjYtMy4yNGE1LjcgNS43IDAgMCAwLTYuODYuOWwtNTIuNDggNTIuNDJhNS42OCA1LjY4IDAgMCAwIC41NiA4LjUzbDcuNzIgNS45M0ExMjYuOCAxMjYuOCAwIDAgMCAxMjggMjU2YzcwLjU4IDAgMTI4LTU3LjQyIDEyOC0xMjggMC0yMi4yNi01LjgtNDQuMTQtMTYuODMtNjMuNDgiLz48cGF0aCBmaWxsPSJ1cmwoI2NpcmNsZS1iKSIgZD0iTTIwNS44IDI2LjM3QTEyNi44IDEyNi44IDAgMCAwIDEyOCAwQzU3LjQzIDAgMCA1Ny40MiAwIDEyOGMwIDIyLjI3IDUuOCA0NC4xNSAxNi44MyA2My40OWw1LjU1IDkuN2E1LjcgNS43IDAgMCAwIDkgMS4xOGwxMi42Ny0xMi42NmE1LjcgNS43IDAgMCAwIC43MS03LjIxQTk5LjU4IDk5LjU4IDAgMCAxIDEyOCAyOC40NGE5OSA5OSAwIDAgMSA0Ni42NiAxMS41OUwxNTMuMTUgNjEuNUE3MS4wOCA3MS4wOCAwIDAgMCA1Ni44OSAxMjhjMCAxLjE4LjMyIDYuNTYuNDEgNy41YTcxIDcxIDAgMCAwIDYuNyAyMy40OCA1LjcgNS43IDAgMCAwIDkuMTcgMS41NWwxMi44Ni0xMi44NWE1LjcgNS43IDAgMCAwIDEuNTItNS4zNWwtMS4wNy00LjU5QTQyLjYzIDQyLjYzIDAgMCAxIDE0OS4xMiA5MWw1LjY3IDMuMjRhNS43IDUuNyAwIDAgMCA2Ljg0LS45bDUyLjQ1LTUyLjQ1YTUuNjggNS42OCAwIDAgMC0uNTYtOC41NHoiLz48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImNpcmNsZS1hIiB4MT0iODIuODYiIHgyPSIyNjMuMDUiIHkxPSIyNjQuMTUiIHkyPSI4My45NiIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiNiMDkwZjUiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM1ZmJmZmYiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0iY2lyY2xlLWIiIHgxPSIwIiB4Mj0iMjE1Ljc1IiB5MT0iMTAyLjAyIiB5Mj0iMTAyLjAyIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agc3RvcC1jb2xvcj0iIzY4ZDdmYSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzdlZjFiMyIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjwvc3ZnPgo=";

export type CircleLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Circle, brand colour #68D7FA. */
export function CircleLogo({ size = 48, alt = "Circle", style, ...props }: CircleLogoProps) {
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

export default CircleLogo;
