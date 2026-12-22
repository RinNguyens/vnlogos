// Provenance Blockchain logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjQwIDI3IDE3MSAxOTYiPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0icHJvdmVuYW5jZS1nMSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiIHgxPSI4MyIgeTE9IjAiIHgyPSIxMjUiIHkyPSIwIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNDREZDRTMiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMwRDVENEYiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0icHJvdmVuYW5jZS1nMiIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiIHgxPSIxNjcuNSIgeTE9IjAiIHgyPSIyMTAiIHkyPSIwIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNDREZDRTMiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMwRDVENEYiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBmaWxsPSIjMEIwQjBCIiBkPSJNNDEuMjUgNTIuNUw4MyAyNy41VjIyMi41TDQxLjI1IDE5OC43NVoiLz48cGF0aCBmaWxsPSJ1cmwoI3Byb3ZlbmFuY2UtZzEpIiBkPSJNODMgMjcuNUwxMjUgNDguNzVWNzdMODMgMTAwWiIvPjxwYXRoIGZpbGw9IiMwQjBCMEIiIGQ9Ik0xMjUgNDguNzVMMTY3LjUgMjcuNVYxMDBMMTI1IDc3WiIvPjxwYXRoIGZpbGw9InVybCgjcHJvdmVuYW5jZS1nMikiIGQ9Ik0xNjcuNSAyNy41TDIxMCA1Mi41VjE5OC43NUwxNjcuNSAyMjIuNVoiLz48cGF0aCBmaWxsPSIjMEIwQjBCIiBkPSJNMTI1IDE3Mi41TDE2Ny41IDE1MFYyMjIuNUwxMjUgMjAwWiIvPjxwYXRoIGZpbGw9InVybCgjcHJvdmVuYW5jZS1nMSkiIGQ9Ik04MyAxNTBMMTI1IDE3Mi41VjIwMEw4MyAyMjIuNVoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjQwIDI3IDE3MSAxOTYiPjxwYXRoIGZpbGw9IiNGRkZGRkYiIGQ9Ik00MS4yNSA1Mi41TDgzIDI3LjVWMjIyLjVMNDEuMjUgMTk4Ljc1WiIvPjxwYXRoIGZpbGw9IiNEOUQ5RDkiIGQ9Ik04MyAyNy41TDEyNSA0OC43NVY3N0w4MyAxMDBaIi8+PHBhdGggZmlsbD0iI0ZGRkZGRiIgZD0iTTEyNSA0OC43NUwxNjcuNSAyNy41VjEwMEwxMjUgNzdaIi8+PHBhdGggZmlsbD0iI0Q5RDlEOSIgZD0iTTE2Ny41IDI3LjVMMjEwIDUyLjVWMTk4Ljc1TDE2Ny41IDIyMi41WiIvPjxwYXRoIGZpbGw9IiNGRkZGRkYiIGQ9Ik0xMjUgMTcyLjVMMTY3LjUgMTUwVjIyMi41TDEyNSAyMDBaIi8+PHBhdGggZmlsbD0iI0Q5RDlEOSIgZD0iTTgzIDE1MEwxMjUgMTcyLjVWMjAwTDgzIDIyMi41WiIvPjwvc3ZnPgo=";

export type ProvenanceLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "dark" for dark backgrounds. */
  variant?: "icon" | "dark";
};

/** Provenance Blockchain, brand colour #0B0B0B. */
export function ProvenanceLogo({ size = 48, variant = "icon", alt = "Provenance Blockchain", style, ...props }: ProvenanceLogoProps) {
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

export default ProvenanceLogo;
