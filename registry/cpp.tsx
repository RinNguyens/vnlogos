// C++ logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI4OCI+PHRpdGxlPkMrKzwvdGl0bGU+PHBhdGggZmlsbD0iIzY0OWFkMiIgZD0iTTI1NiA4NC42cTAtNy4yLTMuMS0xMi44LTMuMi01LjQtOS4zLTlsLTEwMi4zLTU5cS0xMy42LTcuNy0yNy4yLjNjLTEzLjUgOC04MS41IDQ3LTEwMS43IDU4LjdBMjQgMjQgMCAwIDAgMCA4NC42VjIwM3EwIDcuMiAzIDEyLjYgMyA1LjYgOS40IDkuMmMyMC4yIDExLjggODguMiA1MC43IDEwMS43IDU4LjdxMTMuNSA4LjIgMjcuMi4yTDI0My42IDIyNXE2LjMtMy42IDkuNC05LjIgMy01LjQgMy0xMi42eiIvPjxwYXRoIGZpbGw9IiMwMDQ0ODIiIGQ9Ik0xMjguNCAxNDMuNSAzIDIxNS43cTMgNS42IDkuNCA5LjJjMjAuMiAxMS44IDg4LjIgNTAuNyAxMDEuNyA1OC43cTEzLjUgOC4yIDI3LjIuMkwyNDMuNiAyMjVxNi4zLTMuNiA5LjQtOS4yeiIvPjxwYXRoIGZpbGw9IiMxYTQ2NzQiIGQ9Ik05MS4zIDE2NC45YTQyLjMgNDIuMyAwIDAgMCA3My42LS4zbC0zNi41LTIxLjF6Ii8+PHBhdGggZmlsbD0iIzAxNTg5YyIgZD0iTTI1NiA4NC42cTAtNy4yLTMuMS0xMi44bC0xMjQuNSA3MS43TDI1MyAyMTUuN3EzLTUuNCAzLTEyLjZ6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTI0OS4xIDE0OC42aC05Ljd2OS44aC05Ljd2LTkuOGgtOS44VjEzOWg5Ljh2LTkuN2g5Ljd2OS43aDkuN3pNMTI4IDU4LjhhODUgODUgMCAwIDEgNzMuMiA0MS44bC40LjctMzcgMjEuM2E0Mi4zIDQyLjMgMCAwIDAtNzkgMjEuMyA0MiA0MiAwIDAgMCA1LjcgMjEgNDIuMyA0Mi4zIDAgMCAwIDczLjMuMWwuMy0uNCAzNyAyMS40QTg1IDg1IDAgMSAxIDEyOCA1OC44bTc1LjkgNzAuNHY5LjdoOS43djkuN2gtOS43djkuOEgxOTR2LTkuOGgtOS43VjEzOWg5Ljd2LTkuN3oiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI4OCI+PHRpdGxlPkMrKzwvdGl0bGU+PHBhdGggZmlsbD0iIzY0OWFkMiIgZD0iTTI1NiA4NC42cTAtNy4yLTMuMS0xMi44LTMuMi01LjQtOS4zLTlsLTEwMi4zLTU5cS0xMy42LTcuNy0yNy4yLjNjLTEzLjUgOC04MS41IDQ3LTEwMS43IDU4LjdBMjQgMjQgMCAwIDAgMCA4NC42VjIwM3EwIDcuMiAzIDEyLjYgMyA1LjYgOS40IDkuMmMyMC4yIDExLjggODguMiA1MC43IDEwMS43IDU4LjdxMTMuNSA4LjIgMjcuMi4yTDI0My42IDIyNXE2LjMtMy42IDkuNC05LjIgMy01LjQgMy0xMi42eiIvPjxwYXRoIGZpbGw9IiMwMDY0YmYiIGQ9Ik0xMjguNCAxNDMuNSAzIDIxNS43cTMgNS42IDkuNCA5LjJjMjAuMiAxMS44IDg4LjIgNTAuNyAxMDEuNyA1OC43cTEzLjUgOC4yIDI3LjIuMkwyNDMuNiAyMjVxNi4zLTMuNiA5LjQtOS4yeiIvPjxwYXRoIGZpbGw9IiMyNTY0YTYiIGQ9Ik05MS4zIDE2NC45YTQyLjMgNDIuMyAwIDAgMCA3My42LS4zbC0zNi41LTIxLjF6Ii8+PHBhdGggZmlsbD0iIzAxNjFhYiIgZD0iTTI1NiA4NC42cTAtNy4yLTMuMS0xMi44bC0xMjQuNSA3MS43TDI1MyAyMTUuN3EzLTUuNCAzLTEyLjZ6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTI0OS4xIDE0OC42aC05Ljd2OS44aC05Ljd2LTkuOGgtOS44VjEzOWg5Ljh2LTkuN2g5Ljd2OS43aDkuN3pNMTI4IDU4LjhhODUgODUgMCAwIDEgNzMuMiA0MS44bC40LjctMzcgMjEuM2E0Mi4zIDQyLjMgMCAwIDAtNzkgMjEuMyA0MiA0MiAwIDAgMCA1LjcgMjEgNDIuMyA0Mi4zIDAgMCAwIDczLjMuMWwuMy0uNCAzNyAyMS40QTg1IDg1IDAgMSAxIDEyOCA1OC44bTc1LjkgNzAuNHY5LjdoOS43djkuN2gtOS43djkuOEgxOTR2LTkuOGgtOS43VjEzOWg5Ljd2LTkuN3oiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjIuMzk0IDZjLS4xNjctLjI5LS4zOTgtLjU0My0uNjUyLS42OUwxMi45MjYuMjJjLS41MDktLjI5NC0xLjM0LS4yOTQtMS44NDggMEwyLjI2IDUuMzFjLS41MDguMjkzLS45MjMgMS4wMTMtLjkyMyAxLjZ2MTAuMThjMCAuMjk0LjEwNC42Mi4yNzEuOTFzLjM5OC41NDMuNjUyLjY5bDguODE2IDUuMDljLjUwOC4yOTMgMS4zNC4yOTMgMS44NDggMGw4LjgxNi01LjA5Yy4yNTQtLjE0Ny40ODUtLjQuNjUyLS42OXMuMjctLjYxNi4yNy0uOTFWNi45MWMuMDAzLS4yOTQtLjEtLjYyLS4yNjgtLjkxTTEyIDE5LjExYy0zLjkyIDAtNy4xMDktMy4xOS03LjEwOS03LjExczMuMTktNy4xMSA3LjExLTcuMTFhNy4xMyA3LjEzIDAgMCAxIDYuMTU2IDMuNTUzbC0zLjA3NiAxLjc4YTMuNTcgMy41NyAwIDAgMC0zLjA4LTEuNzhBMy41NiAzLjU2IDAgMCAwIDguNDQ0IDEyIDMuNTYgMy41NiAwIDAgMCAxMiAxNS41NTVhMy41NyAzLjU3IDAgMCAwIDMuMDgtMS43NzhsMy4wNzggMS43OEE3LjE0IDcuMTQgMCAwIDEgMTIgMTkuMTFtNy4xMS02LjcxNWgtLjc5di43OWgtLjc5di0uNzloLS43OXYtLjc5aC43OXYtLjc5aC43OXYuNzloLjc5em0yLjk2MiAwaC0uNzl2Ljc5aC0uNzl2LS43OWgtLjc5di0uNzloLjc5di0uNzloLjc5di43OWguNzl6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type CppLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** C++, brand colour #00599C. */
export function CppLogo({ size = 48, variant = "icon", color = "currentColor", alt = "C++", style, ...props }: CppLogoProps) {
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

export default CppLogo;
