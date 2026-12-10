// Heroku logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI4NSI+PHBhdGggZmlsbD0iIzQzMDA5OCIgZD0iTTIzMC40IDBjMTMuOTk2IDAgMjUuMzcgMTEuMjMyIDI1LjU5NyAyNS4xNzdsLjAwMy40MjN2MjMzLjI0NGMwIDEzLjk5Ni0xMS4yMzUgMjUuMzctMjUuMTc3IDI1LjU5N2wtLjQyMy4wMDNIMjUuNmMtMTMuOTk2IDAtMjUuMzctMTEuMjM1LTI1LjU5Ny0yNS4xNzZMMCAyNTguODQ0VjI1LjZDMCAxMS42MDEgMTEuMjM1LjIzIDI1LjE3Ny4wMDNMMjUuNiAwem0wIDE0LjIyMkgyNS42Yy02LjE3NCAwLTExLjIxOCA0Ljk0OC0xMS4zNzQgMTEuMDg1bC0uMDA0LjI5M3YyMzMuMjQ0YzAgNi4xNzQgNC45NDggMTEuMjE4IDExLjA4NSAxMS4zNzRsLjI5My4wMDRoMjA0LjhjNi4xNzcgMCAxMS4yMTgtNC45NDcgMTEuMzc0LTExLjA4NGwuMDA0LS4yOTRWMjUuNmMwLTYuMjcyLTUuMTAyLTExLjM3OC0xMS4zNzgtMTEuMzc4TTY0IDE4NC44OWwzMiAyOC40NDQtMzIgMjguNDQ1ek05Mi40NDQgNDIuNjY3djgwLjc1YzE0LjIwMS00LjYyMiAzNC4wNTItOS42NCA1My4zMzQtOS42NCAxNy41ODIgMCAyOC4xMDYgNi45MTMgMzMuODM4IDEyLjcxMiAxMi4xMDkgMTIuMjUgMTIuMzk3IDI3LjgyIDEyLjM4MSAyOS44OTd2LjA1OGwuMDAzIDg1LjMzNGgtMjguNDQ0di04NC45NDJjLS4xNC02LjYzOS0zLjM0LTE0LjYxNC0xNy43NzgtMTQuNjE0LTI4LjYzMiAwLTYwLjcxNCAxNC4yNTctNjEuNjY2IDE0LjY4M2wtLjAyLjAwOUw2NCAxNjYuMDE2VjQyLjY2NnptOTkuNTU2IDBjLTEuOTIgMTYuMTU2LTguNDcgMzEuNjQ0LTIxLjMzMyA0Ni4yMjJoLTI4LjQ0NWMxMS4xNzktMTQuNjY3IDE4LjE5OC0zMC4xMDEgMjEuMzM0LTQ2LjIyMloiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI4NSI+PHBhdGggZmlsbD0iIzczMDRmZiIgZD0iTTIzMC40IDBjMTMuOTk2IDAgMjUuMzcgMTEuMjMyIDI1LjU5NyAyNS4xNzdsLjAwMy40MjN2MjMzLjI0NGMwIDEzLjk5Ni0xMS4yMzUgMjUuMzctMjUuMTc3IDI1LjU5N2wtLjQyMy4wMDNIMjUuNmMtMTMuOTk2IDAtMjUuMzctMTEuMjM1LTI1LjU5Ny0yNS4xNzZMMCAyNTguODQ0VjI1LjZDMCAxMS42MDEgMTEuMjM1LjIzIDI1LjE3Ny4wMDNMMjUuNiAwem0wIDE0LjIyMkgyNS42Yy02LjE3NCAwLTExLjIxOCA0Ljk0OC0xMS4zNzQgMTEuMDg1bC0uMDA0LjI5M3YyMzMuMjQ0YzAgNi4xNzQgNC45NDggMTEuMjE4IDExLjA4NSAxMS4zNzRsLjI5My4wMDRoMjA0LjhjNi4xNzcgMCAxMS4yMTgtNC45NDcgMTEuMzc0LTExLjA4NGwuMDA0LS4yOTRWMjUuNmMwLTYuMjcyLTUuMTAyLTExLjM3OC0xMS4zNzgtMTEuMzc4TTY0IDE4NC44OWwzMiAyOC40NDQtMzIgMjguNDQ1ek05Mi40NDQgNDIuNjY3djgwLjc1YzE0LjIwMS00LjYyMiAzNC4wNTItOS42NCA1My4zMzQtOS42NCAxNy41ODIgMCAyOC4xMDYgNi45MTMgMzMuODM4IDEyLjcxMiAxMi4xMDkgMTIuMjUgMTIuMzk3IDI3LjgyIDEyLjM4MSAyOS44OTd2LjA1OGwuMDAzIDg1LjMzNGgtMjguNDQ0di04NC45NDJjLS4xNC02LjYzOS0zLjM0LTE0LjYxNC0xNy43NzgtMTQuNjE0LTI4LjYzMiAwLTYwLjcxNCAxNC4yNTctNjEuNjY2IDE0LjY4M2wtLjAyLjAwOUw2NCAxNjYuMDE2VjQyLjY2NnptOTkuNTU2IDBjLTEuOTIgMTYuMTU2LTguNDcgMzEuNjQ0LTIxLjMzMyA0Ni4yMjJoLTI4LjQ0NWMxMS4xNzktMTQuNjY3IDE4LjE5OC0zMC4xMDEgMjEuMzM0LTQ2LjIyMloiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI4NSI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMjMwLjQgMGMxMy45OTYgMCAyNS4zNyAxMS4yMzIgMjUuNTk3IDI1LjE3N2wuMDAzLjQyM3YyMzMuMjQ0YzAgMTMuOTk2LTExLjIzNSAyNS4zNy0yNS4xNzcgMjUuNTk3bC0uNDIzLjAwM0gyNS42Yy0xMy45OTYgMC0yNS4zNy0xMS4yMzUtMjUuNTk3LTI1LjE3NkwwIDI1OC44NDRWMjUuNkMwIDExLjYwMSAxMS4yMzUuMjMgMjUuMTc3LjAwM0wyNS42IDB6bTAgMTQuMjIySDI1LjZjLTYuMTc0IDAtMTEuMjE4IDQuOTQ4LTExLjM3NCAxMS4wODVsLS4wMDQuMjkzdjIzMy4yNDRjMCA2LjE3NCA0Ljk0OCAxMS4yMTggMTEuMDg1IDExLjM3NGwuMjkzLjAwNGgyMDQuOGM2LjE3NyAwIDExLjIxOC00Ljk0NyAxMS4zNzQtMTEuMDg0bC4wMDQtLjI5NFYyNS42YzAtNi4yNzItNS4xMDItMTEuMzc4LTExLjM3OC0xMS4zNzhNNjQgMTg0Ljg5bDMyIDI4LjQ0NC0zMiAyOC40NDV6TTkyLjQ0NCA0Mi42Njd2ODAuNzVjMTQuMjAxLTQuNjIyIDM0LjA1Mi05LjY0IDUzLjMzNC05LjY0IDE3LjU4MiAwIDI4LjEwNiA2LjkxMyAzMy44MzggMTIuNzEyIDEyLjEwOSAxMi4yNSAxMi4zOTcgMjcuODIgMTIuMzgxIDI5Ljg5N3YuMDU4bC4wMDMgODUuMzM0aC0yOC40NDR2LTg0Ljk0MmMtLjE0LTYuNjM5LTMuMzQtMTQuNjE0LTE3Ljc3OC0xNC42MTQtMjguNjMyIDAtNjAuNzE0IDE0LjI1Ny02MS42NjYgMTQuNjgzbC0uMDIuMDA5TDY0IDE2Ni4wMTZWNDIuNjY2em05OS41NTYgMGMtMS45MiAxNi4xNTYtOC40NyAzMS42NDQtMjEuMzMzIDQ2LjIyMmgtMjguNDQ1YzExLjE3OS0xNC42NjcgMTguMTk4LTMwLjEwMSAyMS4zMzQtNDYuMjIyWiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type HerokuLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Heroku, brand colour #430098. */
export function HerokuLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Heroku", style, ...props }: HerokuLogoProps) {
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
      src={variant === "dark" ? dark : icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default HerokuLogo;
