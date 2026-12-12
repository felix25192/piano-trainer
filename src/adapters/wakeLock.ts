/**
 * Keeps the screen on while the app listens.
 *
 * Played with both hands, the screen is never touched, and an iPad locks
 * after two minutes by default — and a locked page loses the microphone. So
 * while listening the screen is asked to stay on. Where the browser cannot
 * (Safari before 16.4, or no permission), nothing happens: the screen then
 * locks as it did before.
 *
 * The browser drops the lock whenever the page is hidden; it is taken again
 * when the page comes back, as long as it is still wanted.
 */
export class ScreenWake {
  private wanted = false;
  private sentinel: WakeLockSentinel | null = null;

  constructor() {
    if (typeof document === "undefined") return;
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible" && this.wanted) void this.take();
    });
  }

  keepOn(): void {
    this.wanted = true;
    void this.take();
  }

  release(): void {
    this.wanted = false;
    const sentinel = this.sentinel;
    this.sentinel = null;
    void sentinel?.release().catch(() => {});
  }

  private async take(): Promise<void> {
    if (this.sentinel && !this.sentinel.released) return;
    try {
      const sentinel = await navigator.wakeLock?.request("screen");
      if (!sentinel) return;
      if (this.wanted) this.sentinel = sentinel;
      else void sentinel.release();
    } catch {
      // Refused or unsupported: the screen behaves as it always did.
    }
  }
}
