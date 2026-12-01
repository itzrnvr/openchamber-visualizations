import type { HostClient } from '@openchamber/sdk';

/**
 * Blocks size their own frame. The observer catches the layout settling
 * after fonts, the theme and the first paint.
 */
export function autoHeight(root: HTMLElement, host: HostClient): void {
  let frame = 0;

  const report = (): void => {
    frame = 0;
    const height = Math.ceil(root.getBoundingClientRect().height);
    if (height > 0) void host.setHeight(height).catch(() => {});
  };

  new ResizeObserver(() => {
    if (frame !== 0) cancelAnimationFrame(frame);
    frame = requestAnimationFrame(report);
  }).observe(root);

  requestAnimationFrame(report);
}
