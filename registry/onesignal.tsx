// OneSignal logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIzNiI+PHBhdGggZmlsbD0iI2U0NGE0OSIgZD0iTTEyOC4zNDQgMEM1Ny41OCAwIDAgNTcuNTgxIDAgMTI4LjM0NGMwIDQ1LjA5NCAyMy41ODggODQuNjM3IDU4LjI3NSAxMDcuNTMxbDYuMjQ0LTQuMTYyYzEuMzg3LS42OTQgMy40NjktMi4wODIgNC44NTYtMi43NzUgMi4wODEtLjY5NCA0LjE2My0yLjA4MiA1LjU1LTIuNzc1IDIuMDgxLS42OTQgNC4xNjMtMS4zODggNi4yNDQtMi43NzUgMS4zODctLjY5NCAzLjQ2OS0xLjM4OCA0Ljg1Ni0yLjA4MiAyLjA4MS0uNjkzIDQuODU2LTEuMzg3IDYuOTM4LTIuMDgxIDIuMDgtLjY5NCAzLjQ2OC0uNjk0IDUuNTUtMS4zODcgMi4wOC0uNjk0IDMuNDY4LS42OTQgNS41NS0xLjM4OCAyLjA4LS42OTQgNC4xNjItLjY5NCA2LjI0My0uNjk0czQuODU3LS42OTMgNi45MzgtLjY5M1YxMzguNzVoLTYuOTM4di0xMy44NzVoMzQuNjg4djkxLjU3NWMxOS40MjUgMi43NzUgMzYuNzY5IDkuNzEzIDUyLjcyNSAxOS40MjUgMzUuMzgxLTIyLjg5NCA1OC4yNzUtNjIuNDM3IDU4LjI3NS0xMDcuNTMxQzI1Ni42ODggNTcuNTggMTk5LjEwNiAwIDEyOC4zNDQgME0xNjYuNSAxMjguMzQ0YzAtMjAuODEzLTE3LjM0NC0zOC4xNTYtMzguMTU2LTM4LjE1Ni0yMC44MTMgMC0zOC4xNTYgMTcuMzQzLTM4LjE1NiAzOC4xNTYgMCAxNC41NjkgOC4zMjUgMjcuNzUgMjAuODEyIDMzLjk5NHY3LjYzYy0xNS45NTYtNi45MzctMjcuNzUtMjIuODkzLTI3Ljc1LTQxLjYyNCAwLTI0Ljk3NSAyMC4xMTktNDUuMDk0IDQ1LjA5NC00NS4wOTRzNDUuMDk0IDIwLjExOSA0NS4wOTQgNDUuMDk0YzAgMTUuOTU2LTguMzI1IDI5LjgzMS0yMC44MTMgMzguMTU2di04LjMyNWM4LjMyNS03LjYzMSAxMy44NzUtMTguMDM3IDEzLjg3NS0yOS44MzFtLTEzLjg3NSA3NS42MTl2LTcuNjMyYzI4LjQ0NC05LjcxMiA0OC41NjMtMzYuNzY4IDQ4LjU2My02OC42ODEgMC0zOS41NDQtMzIuNjA3LTcyLjE1LTcyLjg0NC03Mi4xNS00MC4yMzggMC03Mi44NDQgMzIuNjA2LTcyLjg0NCA3Mi44NDQgMCAzMy45OTQgMjMuNTg4IDYzLjEzMSA1NS41IDcwLjc2MnY2LjkzOGMtMzUuMzgxLTcuNjMxLTYyLjQzNy0zOS41NDQtNjIuNDM3LTc3LjcgMC00NC40IDM1LjM4LTc5Ljc4MSA3OS43OC03OS43ODFzNzkuNzgyIDM1LjM4IDc5Ljc4MiA3OS43OGMwIDM1LjM4Mi0yMy41ODcgNjUuOTA3LTU1LjUgNzUuNjIiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIzNiI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTI4LjM0NCAwQzU3LjU4IDAgMCA1Ny41ODEgMCAxMjguMzQ0YzAgNDUuMDk0IDIzLjU4OCA4NC42MzcgNTguMjc1IDEwNy41MzFsNi4yNDQtNC4xNjJjMS4zODctLjY5NCAzLjQ2OS0yLjA4MiA0Ljg1Ni0yLjc3NSAyLjA4MS0uNjk0IDQuMTYzLTIuMDgyIDUuNTUtMi43NzUgMi4wODEtLjY5NCA0LjE2My0xLjM4OCA2LjI0NC0yLjc3NSAxLjM4Ny0uNjk0IDMuNDY5LTEuMzg4IDQuODU2LTIuMDgyIDIuMDgxLS42OTMgNC44NTYtMS4zODcgNi45MzgtMi4wODEgMi4wOC0uNjk0IDMuNDY4LS42OTQgNS41NS0xLjM4NyAyLjA4LS42OTQgMy40NjgtLjY5NCA1LjU1LTEuMzg4IDIuMDgtLjY5NCA0LjE2Mi0uNjk0IDYuMjQzLS42OTRzNC44NTctLjY5MyA2LjkzOC0uNjkzVjEzOC43NWgtNi45Mzh2LTEzLjg3NWgzNC42ODh2OTEuNTc1YzE5LjQyNSAyLjc3NSAzNi43NjkgOS43MTMgNTIuNzI1IDE5LjQyNSAzNS4zODEtMjIuODk0IDU4LjI3NS02Mi40MzcgNTguMjc1LTEwNy41MzFDMjU2LjY4OCA1Ny41OCAxOTkuMTA2IDAgMTI4LjM0NCAwTTE2Ni41IDEyOC4zNDRjMC0yMC44MTMtMTcuMzQ0LTM4LjE1Ni0zOC4xNTYtMzguMTU2LTIwLjgxMyAwLTM4LjE1NiAxNy4zNDMtMzguMTU2IDM4LjE1NiAwIDE0LjU2OSA4LjMyNSAyNy43NSAyMC44MTIgMzMuOTk0djcuNjNjLTE1Ljk1Ni02LjkzNy0yNy43NS0yMi44OTMtMjcuNzUtNDEuNjI0IDAtMjQuOTc1IDIwLjExOS00NS4wOTQgNDUuMDk0LTQ1LjA5NHM0NS4wOTQgMjAuMTE5IDQ1LjA5NCA0NS4wOTRjMCAxNS45NTYtOC4zMjUgMjkuODMxLTIwLjgxMyAzOC4xNTZ2LTguMzI1YzguMzI1LTcuNjMxIDEzLjg3NS0xOC4wMzcgMTMuODc1LTI5LjgzMW0tMTMuODc1IDc1LjYxOXYtNy42MzJjMjguNDQ0LTkuNzEyIDQ4LjU2My0zNi43NjggNDguNTYzLTY4LjY4MSAwLTM5LjU0NC0zMi42MDctNzIuMTUtNzIuODQ0LTcyLjE1LTQwLjIzOCAwLTcyLjg0NCAzMi42MDYtNzIuODQ0IDcyLjg0NCAwIDMzLjk5NCAyMy41ODggNjMuMTMxIDU1LjUgNzAuNzYydjYuOTM4Yy0zNS4zODEtNy42MzEtNjIuNDM3LTM5LjU0NC02Mi40MzctNzcuNyAwLTQ0LjQgMzUuMzgtNzkuNzgxIDc5Ljc4LTc5Ljc4MXM3OS43ODIgMzUuMzggNzkuNzgyIDc5Ljc4YzAgMzUuMzgyLTIzLjU4NyA2NS45MDctNTUuNSA3NS42MiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type OnesignalLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** OneSignal, brand colour #E44A49. */
export function OnesignalLogo({ size = 48, variant = "icon", color = "currentColor", alt = "OneSignal", style, ...props }: OnesignalLogoProps) {
  if (variant === "mono") {
    return (
      <span
        role="img"
        aria-label={alt}
        style={{ display: "inline-block", width: size, height: size, flex: "none", backgroundColor: color, WebkitMask: mono, mask: mono, ...style }}
        {...(props as object)}
      />
    );
  }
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

export default OnesignalLogo;
