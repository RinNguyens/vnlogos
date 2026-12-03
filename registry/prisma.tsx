// Prisma logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMxMCI+PHBhdGggZD0iTTI1NC4zMTMgMjM1LjUxOSAxNDggOS43NDlBMTcuMDYgMTcuMDYgMCAwIDAgMTMzLjQ3My4wMzdhMTYuODcgMTYuODcgMCAwIDAtMTUuNTMzIDguMDUyTDIuNjMzIDE5NC44NDhhMTcuNDcgMTcuNDcgMCAwIDAgLjE5MyAxOC43NDdMNTkuMiAzMDAuODk2YTE4LjEzIDE4LjEzIDAgMCAwIDIwLjM2MyA3LjQ4OWwxNjMuNTk5LTQ4LjM5MmExNy45MyAxNy45MyAwIDAgMCAxMS4yNi05LjcyMiAxNy41NCAxNy41NCAwIDAgMC0uMTAxLTE0Ljc2em0tMjMuODAyIDkuNjgzLTEzOC44MjMgNDEuMDVjLTQuMjM1IDEuMjYtOC4zLTIuNDExLTcuNDE5LTYuNjg1bDQ5LjU5OC0yMzcuNDg0Yy45MjctNC40NDMgNy4wNjMtNS4xNDcgOS4wMDMtMS4wMzVsOTEuODE0IDE5NC45NzNhNi42MyA2LjYzIDAgMCAxLTQuMTggOS4xOHoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMxMCI+PHBhdGggZD0iTTI1NC4zMTMgMjM1LjUxOSAxNDggOS43NDlBMTcuMDYgMTcuMDYgMCAwIDAgMTMzLjQ3My4wMzdhMTYuODcgMTYuODcgMCAwIDAtMTUuNTMzIDguMDUyTDIuNjMzIDE5NC44NDhhMTcuNDcgMTcuNDcgMCAwIDAgLjE5MyAxOC43NDdMNTkuMiAzMDAuODk2YTE4LjEzIDE4LjEzIDAgMCAwIDIwLjM2MyA3LjQ4OWwxNjMuNTk5LTQ4LjM5MmExNy45MyAxNy45MyAwIDAgMCAxMS4yNi05LjcyMiAxNy41NCAxNy41NCAwIDAgMC0uMTAxLTE0Ljc2em0tMjMuODAyIDkuNjgzLTEzOC44MjMgNDEuMDVjLTQuMjM1IDEuMjYtOC4zLTIuNDExLTcuNDE5LTYuNjg1bDQ5LjU5OC0yMzcuNDg0Yy45MjctNC40NDMgNy4wNjMtNS4xNDcgOS4wMDMtMS4wMzVsOTEuODE0IDE5NC45NzNhNi42MyA2LjYzIDAgMCAxLTQuMTggOS4xOHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjEuODA3IDE4LjI4NSAxMy41NTMuNzU3YTEuMzIgMS4zMiAwIDAgMC0xLjEyOS0uNzU1IDEuMzEgMS4zMSAwIDAgMC0xLjIwNi42MjZsLTguOTUyIDE0LjVhMS4zNiAxLjM2IDAgMCAwIC4wMTYgMS40NTVsNC4zNzYgNi43NzhhMS40MSAxLjQxIDAgMCAwIDEuNTguNTgxbDEyLjcwMy0zLjc1N2MuMzg5LS4xMTUuNzA3LS4zOS44NzMtLjc1NXMuMTY0LS43ODMtLjAwNy0xLjE0NW0tMS44NDguNzUyTDkuMTggMjIuMjI0YS40NTIuNDUyIDAgMCAxLS41NzUtLjUybDMuODUtMTguNDM4Yy4wNzItLjM0NS41NDktLjQuNjk5LS4wOGw3LjEyOSAxNS4xMzhhLjUxNS41MTUgMCAwIDEtLjMyNS43MTMiLz48L3N2Zz4K\") center / contain no-repeat";

export type PrismaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Prisma, brand colour #2D3748. */
export function PrismaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Prisma", style, ...props }: PrismaLogoProps) {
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

export default PrismaLogo;
