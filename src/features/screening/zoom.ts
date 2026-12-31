type Point = { x: number; y: number };
type Frame = { width: number; height: number };
export type Touch = { pageX: number; pageY: number };
export type Zoom = Point & { scale: number };
export const initialZoom: Zoom = { scale: 1, x: 0, y: 0 };
export const maxZoom = 4;

export function gesture(touches: readonly Touch[]) {
  const [a, b] = touches;
  return b
    ? {
        x: (a.pageX + b.pageX) / 2,
        y: (a.pageY + b.pageY) / 2,
        distance: Math.hypot(b.pageX - a.pageX, b.pageY - a.pageY),
      }
    : { x: a.pageX, y: a.pageY, distance: 0 };
}

function bound(value: number, size: number, frame: number) {
  const limit = Math.max(0, (size - frame) / 2);
  return Math.max(-limit, Math.min(limit, value));
}

export function mapViewport(box: string, frame: Frame) {
  const [left, top, width, height] = box.split(' ').map(Number);
  const fit = Math.min(frame.width / width, frame.height / height);
  return {
    move(
      previous: Zoom,
      target: number,
      dx = 0,
      dy = 0,
      focus: Point = initialZoom,
    ): Zoom {
      const scale = Math.max(1, Math.min(maxZoom, target));
      if (scale === 1) return initialZoom;
      // Mantém sob os dedos o mesmo ponto da figura durante a pinça.
      const ratio = scale / previous.scale;
      const x = focus.x + (previous.x - focus.x) * ratio + dx;
      const y = focus.y + (previous.y - focus.y) * ratio + dy;
      return {
        scale,
        x: bound(x, width * fit * scale, frame.width),
        y: bound(y, height * fit * scale, frame.height),
      };
    },
    viewBox({ scale, x, y }: Zoom) {
      if (scale === 1) return box;
      return [
        left + (width - width / scale) / 2 - x / (scale * fit),
        top + (height - height / scale) / 2 - y / (scale * fit),
        width / scale,
        height / scale,
      ].join(' ');
    },
  };
}
