// Couchbase logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2VkMjIyNiIgZD0iTTEyOCAwQzU3LjQyNiAwIDAgNTcuMjMzIDAgMTI4YzAgNzAuNTc0IDU3LjIzMyAxMjggMTI4IDEyOCA3MC41NzQgMCAxMjgtNTcuMjMzIDEyOC0xMjhTMTk4LjU3NCAwIDEyOCAwbTg2LjQyOSAxNTAuNDI5YzAgNy43MzQtNC40NDcgMTQuNTAyLTEzLjE0OCAxNi4wNDgtMTUuMDgyIDIuNzA3LTQ2Ljc5MiA0LjI1NC03My4yODEgNC4yNTRzLTU4LjItMS41NDctNzMuMjgxLTQuMjU0Yy04LjctMS41NDYtMTMuMTQ4LTguMzE0LTEzLjE0OC0xNi4wNDh2LTQ5Ljg4NWMwLTcuNzM0IDUuOTk0LTE0Ljg4OCAxMy4xNDgtMTYuMDQ5IDQuNDQ3LS43NzMgMTQuODg4LTEuNTQ2IDIzLjAxLTEuNTQ2IDMuMDkzIDAgNS42MDYgMi4zMiA1LjYwNiA1Ljk5NHYzNC45OTdsNDQuODU4LS45NjcgNDQuODU4Ljk2N1Y4OC45NDNjMC0zLjY3NCAyLjUxNC01Ljk5NCA1LjYwOC01Ljk5NCA4LjEyIDAgMTguNTYyLjc3MyAyMy4wMDkgMS41NDYgNy4zNDcgMS4xNiAxMy4xNDggOC4zMTUgMTMuMTQ4IDE2LjA0OS0uMzg3IDE2LjQzNS0uMzg3IDMzLjI1Ny0uMzg3IDQ5Ljg4NSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjAuMTExIDE0LjEwNGExLjQ2NyAxLjQ1OCAwIDAgMS0xLjIzNSAxLjUwM2MtMS40MjIuMjQ0LTQuMzg1LjM5OC02Ljg3NS4zOThzLTUuNDU0LS4xNS02Ljg3Ny0uMzk4Yy0uODE0LS4xNC0xLjIzNS0uNzg3LTEuMjM1LTEuNTAzVjkuNDE3YTEuNTcgMS41NiAwIDAgMSAxLjIzNS0xLjUwNSAxNS43MiAxNS42MTkgMCAwIDEgMi4xNTYtLjE0LjUzNy41MzMgMCAwIDEgLjUyMy41NDN2My4zMDNjMS40NjMgMCAyLjcyNy0uMDg2IDQuMjAxLS4wODZzMi43MjcuMDg2IDQuMTk2LjA4NlY4LjM0MmEuNTM1LjUzMiAwIDAgMSAuNDk0LS41NjloLjAyN2ExNS45OTUgMTUuODkxIDAgMCAxIDIuMTU2LjE0IDEuNTcgMS41NiAwIDAgMSAxLjIzNCAxLjUwNHpNMTIuMDAxIDBDNS4zNzMgMCAwIDUuMzc0IDAgMTJjMCA2LjYyOCA1LjM3MyAxMiAxMiAxMiA2LjYyOCAwIDEyLTUuMzcyIDEyLTEyIDAtNi42MjYtNS4zNzMtMTItMTItMTJ6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type CouchbaseLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Couchbase, brand colour #EA2328. */
export function CouchbaseLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Couchbase", style, ...props }: CouchbaseLogoProps) {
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

export default CouchbaseLogo;
