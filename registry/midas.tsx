// Midas logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMC41MyA0MiAyOC4yOCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJtaWRhcy1wYWludDBfbGluZWFyXzE1NjdfNjEzNiIgeDE9IjAiIHgyPSIxNCIgeTE9IjE2LjY3IiB5Mj0iMTYuNjciIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBzdG9wLWNvbG9yPSIjMzg2NGZmIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMzg5NGZmIi8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9Im1pZGFzLXBhaW50MV9saW5lYXJfMTU2N182MTM2IiB4MT0iMjgiIHgyPSI0MiIgeTE9IjE2LjY3IiB5Mj0iMTYuNjciIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBzdG9wLWNvbG9yPSIjMzg2NGZmIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMzg5NGZmIi8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9Im1pZGFzLXBhaW50Ml9saW5lYXJfMTU2N182MTM2IiB4MT0iNyIgeDI9IjM1IiB5MT0iMTIuNjciIHkyPSIxMi42NyIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiMzODY0ZmYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMzODk0ZmYiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBmaWxsPSJ1cmwoI21pZGFzLXBhaW50MF9saW5lYXJfMTU2N182MTM2KSIgZmlsbC1vcGFjaXR5PSIuNSIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNNyA4LjE3Ljc1IDQuNmEuNS41IDAgMCAwLS43NS40M1YyMC42YzAgLjM2LjIuNjkuNS44N2wxMi43NSA3LjI4YS41LjUgMCAwIDAgLjc1LS40M3YtNy4zOWwtNy00LjI1eiIgY2xpcC1ydWxlPSJldmVub2RkIi8+PHBhdGggZmlsbD0idXJsKCNtaWRhcy1wYWludDFfbGluZWFyXzE1NjdfNjEzNikiIGZpbGwtb3BhY2l0eT0iLjUiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTI4IDIwLjkydjcuMzljMCAuMzguNDEuNjIuNzUuNDNsMTIuNzUtNy4yOGExIDEgMCAwIDAgLjUtLjg3VjUuMDNhLjUuNSAwIDAgMC0uNzUtLjQzTDM1IDguMTd2OC41eiIgY2xpcC1ydWxlPSJldmVub2RkIi8+PHBhdGggZmlsbD0iIzM4NjRmZiIgZD0iTTcgMS4wM0EuNS41IDAgMCAxIDcuNzUuNmwxMyA3LjQzYS41LjUgMCAwIDAgLjUgMGwxMy03LjQzYS41LjUgMCAwIDEgLjc1LjQzdjE1LjY0bC0xMy43NCA4LjM0YS41LjUgMCAwIDEtLjUyIDBMNyAxNi42N3oiLz48cGF0aCBmaWxsPSJ1cmwoI21pZGFzLXBhaW50Ml9saW5lYXJfMTU2N182MTM2KSIgZD0iTTcgMS4wM0EuNS41IDAgMCAxIDcuNzUuNmwxMyA3LjQzYS41LjUgMCAwIDAgLjUgMGwxMy03LjQzYS41LjUgMCAwIDEgLjc1LjQzdjE1LjY0bC0xMy43NCA4LjM0YS41LjUgMCAwIDEtLjUyIDBMNyAxNi42N3oiLz48L3N2Zz4K";

export type MidasLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Midas, brand colour #3864FF. */
export function MidasLogo({ size = 48, alt = "Midas", style, ...props }: MidasLogoProps) {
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

export default MidasLogo;
