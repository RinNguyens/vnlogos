// Weaviate logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9Ii0wLjYzIC0wLjY2IDMxLjEyIDE5LjMxIj48dGl0bGU+V2VhdmlhdGU8L3RpdGxlPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0id2VhdmlhdGUtYSIgeDE9IjUuNjA1IiB4Mj0iMTcuMTUiIHkxPSIwIiB5Mj0iMjIuNjE4IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agc3RvcC1jb2xvcj0iIzc1ZmJhZSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2I2Zjg3NCIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9InVybCgjd2VhdmlhdGUtYSkiIGQ9Ik0yOC42MDEgMy4wNDkgMjMuNjUzLjI1YTEuODkgMS44OSAwIDAgMC0xLjg3Ni0uMDAzYy0uNTg5LjMyOS0uOTQuOTE5LS45NCAxLjU3OHY2LjAxOEwxOC4yNjQgNi40YTYuODggNi44OCAwIDAgMC02LjcwMy4wMDdsLTIuNTU0IDEuNDR2LTYuMDJjMC0uNjYtLjM1LTEuMjUtLjk0LTEuNTc4YTEuOSAxLjkgMCAwIDAtMS44NzUuMDAzTDEuMjQzIDMuMDVBMi40MiAyLjQyIDAgMCAwIDAgNS4xNDd2Ni42NDdjMCAxLjE0NS41OTIgMi4xOTcgMS41ODcgMi44MTJsNC41MDUgMi43OTVBNCA0IDAgMCAwIDguMjE3IDE4YTQuMDUgNC4wNSAwIDAgMCAyLjM4NC0uNzczbDMuMTMyLTIuM2MuNjQzLS40NzMgMS43My0uNDczIDIuMzczIDBsMy4xMzIgMi4yOTlhNC4wNyA0LjA3IDAgMCAwIDQuNTA5LjE3M2w0LjUxLTIuNzk4YTMuMyAzLjMgMCAwIDAgMS41ODYtMi43NVY1LjE0OEEyLjQxIDIuNDEgMCAwIDAgMjguNiAzLjA1ek04LjE3NSAxNi43OGEyLjcgMi43IDAgMCAxLTEuMzkyLS4zOTdMMi4yNiAxMy41NzdhMi4xIDIuMSAwIDAgMS0xLjAwNS0xLjc4M1Y1LjE0OWMwLS40My4yMzYtLjgzLjYxOC0xLjA0M2w0Ljk0OS0yLjc5N2EuNjMuNjMgMCAwIDEgLjYxOCAwIC41OS41OSAwIDAgMSAuMzA5LjUyMnYxMy43OWMwIC40MjguMTQ5LjgzMi40MjMgMS4xNnptMS44NzctLjY3OC0uMDIuMDEyYS42Mi42MiAwIDAgMS0uMzguMTI3Yy0uMzEgMC0uNjQ1LS4yMzgtLjY0NS0uNjI0di0yLjAzNWwzLjg5Ny0yLjQyMWEzLjg2IDMuODYgMCAwIDEgNC4wNSAwbDMuODkyIDIuNDIyLjAwNCAyLjAzMmMwIC4zODYtLjMzNS42MjQtLjY0NS42MjRhLjcuNyAwIDAgMS0uNDA2LS4xMzZsLTIuOTMzLTIuMTUzYy0xLjA5LS44LTIuNzk3LS44LTMuODg3IDB6bTcuNTc3LTUuOTdhNS4xNSA1LjE1IDAgMCAwLTUuNDAzIDBsLTMuMjIgMi4wMDFWOS4yNTlsMy4xODItMS43OTMuMDEzLS4wMDlhNS42IDUuNiAwIDAgMSA1LjQzNiAwbDMuMiAxLjc5NS4wMDYgMi44OHptOS43OTEgMy41NC00LjM0NyAyLjY5OGEyLjczIDIuNzMgMCAwIDEtMS4zOS40MDkgMS44IDEuOCAwIDAgMCAuNDIxLTEuMTZsLS4wMTMtNi43MTdWMS44MjdjMC0uMzEuMjE2LS40NjguMzEtLjUyMWEuNjMuNjMgMCAwIDEgLjYxNyAwbDQuOTUgMi43OThjLjM3OS4yMTYuNjE1LjYxNS42MTUgMS4wNDN2Ni42NjRhMi4wOSAyLjA5IDAgMCAxLTEuMDA1IDEuNzZsLS4xNjIuMWguMDA2eiIvPjwvc3ZnPgo=";

export type WeaviateLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Weaviate. */
export function WeaviateLogo({ size = 48, alt = "Weaviate", style, ...props }: WeaviateLogoProps) {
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

export default WeaviateLogo;
