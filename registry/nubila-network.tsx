// Nubila Network logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMzMuNTYgMTI5Ij48cGF0aCBmaWxsPSIjODJkMGRkIiBkPSJNMzIuNDYgMjAuOTVhMy45IDMuOSAwIDAgMS00LjU2IDMuMDJDMTQuMDIgMjEuMTUgMi44MyAzMi4xLjQ1IDQ0LjVjLS43OCA0LjA1LS41MyA4LjA2LjU3IDExLjc3IDIuOTMgOS45MSAxNC41NiAxNC4yNiAyMy4zOCA4Ljg3bDM4LjgxLTIzLjcyYzQuODQtMi45MiAxMC4yLTMuNjcgMTMuNjMtMS4xIDMuMjYgMi40MSAyLjg3IDguMTcgMi4xIDEyLjE2bC0uNDIgMi4yMmExLjU0IDEuNTQgMCAwIDAgMi4zIDEuNjFzMjIuMDYtMTMuMjUgMjkuNDUtMTcuNjFjMTEuMS02LjU1IDEwLjA4LTE3LjAzIDIuOTUtMjQuMDZhMjUgMjUgMCAwIDAtMTIuOC02LjczIDI0LjggMjQuOCAwIDAgMC0xNi44IDIuNjggNS45NSA1Ljk1IDAgMCAxLTcuNTEtMS40MkEyNSAyNSAwIDAgMCA2MC43NC4zQzQ4LjU5LTEuNjcgMzUuNzIgNi4wOSAzMi40NSAyMC45NSIvPjxwYXRoIGZpbGw9IiM0MzZmOTAiIGQ9Ik0xMDEuMSAxMDguMDVhMy45IDMuOSAwIDAgMSA0LjU2LTMuMDJjMTMuODggMi44MiAyNS4wNy04LjE0IDI3LjQ1LTIwLjUzLjc4LTQuMDUuNTMtOC4wNi0uNTctMTEuNzctMi45My05LjkxLTE0LjU2LTE0LjI2LTIzLjM4LTguODdMNzAuMzUgODcuNThjLTQuODMgMi45Mi0xMC4yIDMuNjctMTMuNjMgMS4xLTMuMjYtMi40MS0yLjg3LTguMTctMi4xLTEyLjE2bC40Mi0yLjIyYTEuNTQgMS41NCAwIDAgMC0yLjMtMS42MlMzMC42OCA4NS45NCAyMy4yOSA5MC4zYy0xMS4xIDYuNTUtMTAuMDcgMTcuMDItMi45NSAyNC4wNWEyNSAyNSAwIDAgMCAxMi44IDYuNzMgMjQuOCAyNC44IDAgMCAwIDE2LjgtMi42OCA1Ljk1IDUuOTUgMCAwIDEgNy41MSAxLjQyIDI1IDI1IDAgMCAwIDE1LjM3IDguODhjMTIuMTUgMS45NiAyNS4wMi01LjggMjguMjktMjAuNjYiLz48L3N2Zz4K";

export type NubilaNetworkLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Nubila Network, brand colour #436F90. */
export function NubilaNetworkLogo({ size = 48, alt = "Nubila Network", style, ...props }: NubilaNetworkLogoProps) {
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

export default NubilaNetworkLogo;
