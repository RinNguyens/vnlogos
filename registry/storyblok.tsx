// Storyblok logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMwMiI+PHRpdGxlPnN0b3J5YmxvazwvdGl0bGU+PHBhdGggZmlsbD0iIzBhYjNhZiIgZD0ibTI0NC40OTUgMC0uMjc0LjI5MmM3LjE1IDAgMTEuNTI0IDUuNTQgMTEuNzY4IDEyLjMybC4wMTEuNnYyMzAuNTUyYzAgNy4xMi00LjE1NiAxMS40NzMtMTAuODUyIDExLjczbC0uNjM1LjAxM0g4OS41NThsLTQyLjQyMyA0NS44MnYtNDYuMTEySDEyLjk2NmMtNi44NjggMC0xMi42MTktNC4xNDYtMTIuOTUtMTAuODQ0TDAgMjQzLjc1NVYxMi45MjFDMCA2LjA2NyA1LjU2Ny4zMjcgMTIuNjQ4LjAxM2wuNjEtLjAxM3ptLTc4LjkzIDQ2Ljk4OUg0Ny4xMzV2MTY0LjQ3SDE1MS40M2M3Ljk1NCAwIDE1LjYxNS0xLjQ3IDIyLjY4Mi0zLjIzMyA2LjYwNS0xLjM2NCAxMi40My00LjI3OCAxNy43MjktNy41MTlsMS4xMjctLjY5OWEzNS41NSAzNS41NSAwIDAgMCAxMi4wOC0xMS45NGwuNTg1LS45OWgtLjMwMmMyLjk0LTUuMjc3IDQuNDItMTEuNDUgNC40Mi0xOC43OTIgMC0xMS40NS0yLjY1Ny0yMC41NjMtNy45NjItMjcuNjEyLTUuNTg5LTYuNzQ4LTEyLjk1Ny0xMS40NS0yMi4zOC0xNC4wOWEzNi43OCAzNi43OCAwIDAgMCAxNy42NjgtMTUuODZjMy44MzUtNy4wNSA1Ljg5OS0xNC4zOSA1Ljg5OS0yMi4wMjRhNDMuOTcgNDMuOTcgMCAwIDAtMTAuMDE3LTI4LjQ5Yy0zLjI0Mi0zLjgyNS03LjM2OS03LjA0OS0xMS43OC05LjQwNC00LjQwNS0yLjQ2My05LjA1OC0zLjY1NC0xNC40NDctMy44MDF6bS0xNi45MjkgOTEuOTIzYzMuNDA2IDAgNS45NjMgMS42NjIgOC4yMzcgNC40NDdhMTYuNCAxNi40IDAgMCAxIDMuMTIyIDkuOTk4YzAgNC4xNjQtMS40MjQgNy40OTctMy42ODkgOS43MjUtMi4zNzQgMi4wNi01LjIzNiAzLjQwNC04LjM2IDMuNTg2bC0uNzI1LjAySDg5LjYwNHYtMjcuNzc2em0tNC44Mi01NS41NjNhMTEuNSAxMS41IDAgMCAxIDcuMzc3IDIuNzc2YzEuOTkgMS45NDUgMy4xMjMgNS4wMDQgMy4xMjMgOS4xNjcgMCA0LjQ1OS0xLjAxIDcuOTMyLTMuMjc2IDkuNzA0bC0uNDEzLjI5NWMtMi4wOTkgMS41NDItNC42OCAyLjg0NC03LjI5MSAzLjAzNWwtLjY1My4wMjRIODkuNTk1VjgzLjM0OXoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTMuOTUzIDExLjQ2Mkg5LjA4OHYyLjM0aDQuNzQ4Yy4yODEgMCAuNTM4LS4xMTguNzQ5LS4zMDUuMTg3LS4xODcuMzA0LS40NjguMzA0LS44MTlhMS40IDEuNCAwIDAgMC0uMjU3LS44NDJjLS4xODgtLjIzNC0uMzk4LS4zNzQtLjY3OS0uMzc0bS4xNjQtMi44M2MuMjEtLjE0LjMwNC0uNDQ1LjMwNC0uODQzIDAtLjM1LS4wOTQtLjYwOC0uMjU3LS43NzFhLjk0Ljk0IDAgMCAwLS42MDgtLjIzNEg5LjA4OHYyLjEwNWg0LjM3NGMuMjM0IDAgLjQ2OC0uMTE3LjY1NS0uMjU3TTIxLjI1MSAwSDIuODljLS41ODUgMC0xLjA1My40NjgtMS4wNTMgMS4wM3YxOC4zODVjMCAuNTYyLjQ2OC45MTIgMS4wMy45MTJINS41OFYyNGwzLjM2OC0zLjY1aDEyLjMwNGMuNTYyIDAgLjkxMy0uMzUuOTEzLS45MzVWMS4wNTNjMC0uNTYyLS4zNTEtMS4wMy0uOTM2LTEuMDN6bS0zLjA4NyAxNC45YTIuOCAyLjggMCAwIDEtMS4wMDYgMS4wM2MtLjQ0NS4yOC0uOTM2LjUzOC0xLjQ5Ny42NTUtLjU2Mi4xNC0xLjE3LjI1Ny0xLjgwMS4yNTdINS41Nzl2LTEzLjFoOS40MDNjLjQ2OCAwIC44NjYuMDk0IDEuMjQuMzA1LjM1MS4xODcuNjc5LjQ0NC45MzYuNzQ4LjUyNC42NC44MDYgMS40NDMuNzk1IDIuMjcgMCAuNjA4LS4xNjQgMS4xOTItLjQ2OCAxLjc1NGEyLjkyIDIuOTIgMCAwIDEtMS40MDMgMS4yNjNjLjc0OC4yMSAxLjMzMy41ODUgMS43NzggMS4xMjMuNDIuNTYxLjYzMSAxLjI4Ni42MzEgMi4xOTkgMCAuNTg0LS4xMTcgMS4wNzYtLjM1IDEuNDk3eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type StoryblokLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Storyblok, brand colour #09B3AF. */
export function StoryblokLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Storyblok", style, ...props }: StoryblokLogoProps) {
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

export default StoryblokLogo;
