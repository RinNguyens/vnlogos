// Kali Linux logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0wLjY1IC0wLjMxIDMzLjMgMzIuNjIiPjx0aXRsZT5LYWxpIExpbnV4PC90aXRsZT48cGF0aCBkPSJNLjg1LjM0Qy4xNy4zNi0uMDUuOS4wMSAxLjNjLjA1LjQ2LjM0LjY4LjkyLjc2QzQgMi40IDcuNzIgMy4yMiAxMCAzLjgyYy0zLjItLjQ1LTYuMS4xLTkuMDIuNjYtLjYuMTMtLjg2LjU4LS44MiAxYS45LjkgMCAwIDAgMS4wMy43OWMyLjI0LS4yOSA2LjExLS44NCA5LjQ2LS41Ny0zLjg1LjQ3LTcuMDYgMS45LTguOSAyLjgyYTEgMSAwIDAgMC0uNiAxLjAzYy4yLjc3LjkuOCAxLjUzLjUzYTQxIDQxIDAgMCAxIDkuNjEtMi4zOWwuMzUuNzUtLjAyLjAxYTYuNSA2LjUgMCAwIDAtMi44IDYuNTggNi40IDYuNCAwIDAgMCA1LjI2IDUuMTFxMS4xLjE4IDIuNTMuMjNjNC45LS4yIDcuNjEgNC4xIDkuMTUgNy44NnEuMjcuNzYuNDQgMS4zNmMuMS4zOS4xNi43NC4xNi43OXEwIC4zMy4wOS42My4wNC4xNC4xNy4zM2EuOC44IDAgMCAwIC42NC4zMnEuMzYgMCAuNTYtLjI0YTEgMSAwIDAgMCAuMTgtLjI5cS4wOC0uMjIuMDgtLjQuMDItLjM1LS4wMy0uOGExNi4zIDE2LjMgMCAwIDAtMy4yMy04LjAzYzIuMS42IDQgMi45IDQuNTQgNC40NnEuMDcuMjIuMjYuNDZjLjA2LjA2LjIuMi40LjI0cS4yMi4wNS4zOSAwYTEgMSAwIDAgMCAuMzUtLjJjLjI2LS4yNS4yNC0uNjUuMjQtLjcycS0uMDItLjIzLS4wOC0uNDYtLjEyLS40Ni0uMzYtMS4wMmMtLjMtLjc1LS43Mi0xLjU3LTEuMTQtMi4xNC0xLjUzLTIuMDgtNC42NC0zLjY5LTguMTItNC40LS44NC0uMTgtMi42OS0uNDYtNC4yNi0uNDZsLS4yOC0uMDJxLS4yNS0uMDEtLjYtLjA1bC0xLjIzLS4xYy0yLjUyLS4yMi0zLjYtMi4wNy0zLjUtMy45LjA5LTEuODIgMS4zNy0zLjU3IDMuOTUtMy41Ny43OCAwIDEuMi4wMyAxLjkuMjNhMzQgMzQgMCAwIDEgNC42MyAxLjkxYy4xOS4xMy4wOC0uMDEuMTQuMi4wNS4xNi4wNC42My40MiAxIC4yNC4yMi41MS4zLjgzLjQ0LjMuMTMuNjMuMjYuOC4zNS42OS40Ljk2LjU5IDEuNTUgMS4zNi4xNi4yLjQ3LjIuNjMgMCAuNjItLjguNzItLjcyIDEuNS0uOTkuNDItLjEzLjM2LS43My0uMDctLjc3YTMuNSAzLjUgMCAwIDEtMS40OC0uNjRjLS4xLS4wNy0uMS0uMDktLjE1LS4xNGEuNC40IDAgMCAwLS4wNS0uNTQgMyAzIDAgMCAxLS42NC0xbC0uMTItLjI1LS4wNy0uMThxMC0uMDMtLjA0LS4wNmwtLjAxLS4wNC0uMTMtLjJ2LS4wMWwtLjA1LS4wOHEtLjA2LS4xMi0uMTgtLjI2bC0uMjctLjNhMjAgMjAgMCAwIDAtNS40My00Ljg4cS0uMjYtLjE2LS40OS0uMjZhMSAxIDAgMCAwLS4zMy0uMDcgMSAxIDAgMCAwLS4zOC4xcS0uMjkuMTQtLjM0LjQ2di4xbC0uMDIuMDJxMCAuMDcuMDIuMWwuMDQuMTkuMTQuMjEuMTIuMTIuMzIuMjloLjAxYTM1IDM1IDAgMCAxIDQuMDQgMy41OCAxMyAxMyAwIDAgMC00Ljc2LTIuMDhxLS42LS4xNS0xLjI1LS4yM2MtMS4zLS4yLTMuNTctLjE0LTMuOC0zLjI1bC4wMS0xLjQycS0uMDItLjI0LS4yMy0uMzRsLTEuMjMtLjQ4QTM1IDM1IDAgMCAwIC44NS4zNCIvPjwvc3ZnPgo=";

export type KaliLinuxLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Kali Linux, brand colour #000000. */
export function KaliLinuxLogo({ size = 48, alt = "Kali Linux", style, ...props }: KaliLinuxLogoProps) {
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

export default KaliLinuxLogo;
