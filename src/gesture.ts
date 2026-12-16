/**
 * Small tap / hold / double-tap recogniser for tiles, chips and the header.
 *
 * - With `holdEnabled = false` and `doubleTapEnabled = false` a click
 *   immediately fires `onTap`.
 * - `holdEnabled = true`: a long press (500 ms) fires `onHold`.
 * - `doubleTapEnabled = true` (defaults to `holdEnabled`): a single click
 *   fires `onTap` after a short delay (to be able to recognise a double
 *   click); a double click fires `onDoubleTap` (or `onHold` if not given).
 * - Enter / Space always fire `onTap` immediately (keyboard access).
 */
const HOLD_TIME = 500;
const DOUBLE_TAP_TIME = 250;
const MOVE_TOLERANCE = 10;

export interface GestureCallbacks {
  onTap: () => void;
  onHold: () => void;
  /** Double click; falls back to onHold. */
  onDoubleTap?: () => void;
}

export class Gesture {
  public holdEnabled = false;
  /** Recognise double clicks; undefined = same as holdEnabled. */
  public doubleTapEnabled?: boolean;
  public callbacks: GestureCallbacks;

  private _holdTimer?: number;
  private _tapTimer?: number;
  private _held = false;
  private _startX = 0;
  private _startY = 0;

  constructor(callbacks: GestureCallbacks) {
    this.callbacks = callbacks;
  }

  public pointerDown = (ev: PointerEvent): void => {
    if (!this.holdEnabled || ev.button !== 0) return;
    this._held = false;
    this._startX = ev.clientX;
    this._startY = ev.clientY;
    this._clearHold();
    this._holdTimer = window.setTimeout(() => {
      this._holdTimer = undefined;
      this._held = true;
      this._clearTap();
      this.callbacks.onHold();
    }, HOLD_TIME);
  };

  public pointerMove = (ev: PointerEvent): void => {
    if (this._holdTimer === undefined) return;
    if (
      Math.abs(ev.clientX - this._startX) > MOVE_TOLERANCE ||
      Math.abs(ev.clientY - this._startY) > MOVE_TOLERANCE
    ) {
      this._clearHold();
    }
  };

  public pointerEnd = (): void => {
    this._clearHold();
  };

  public contextMenu = (ev: Event): void => {
    // Prevent the browser context menu on long press (mobile).
    if (this.holdEnabled) ev.preventDefault();
  };

  public click = (ev: MouseEvent): void => {
    ev.stopPropagation();
    if (this._held) {
      // The click that ends a long press must not also toggle.
      this._held = false;
      return;
    }
    if (!(this.doubleTapEnabled ?? this.holdEnabled)) {
      this.callbacks.onTap();
      return;
    }
    if (this._tapTimer !== undefined) {
      this._clearTap();
      (this.callbacks.onDoubleTap ?? this.callbacks.onHold)();
      return;
    }
    this._tapTimer = window.setTimeout(() => {
      this._tapTimer = undefined;
      this.callbacks.onTap();
    }, DOUBLE_TAP_TIME);
  };

  public keyDown = (ev: KeyboardEvent): void => {
    if (ev.key !== "Enter" && ev.key !== " ") return;
    ev.preventDefault();
    this.callbacks.onTap();
  };

  public dispose(): void {
    this._clearHold();
    this._clearTap();
  }

  private _clearHold(): void {
    if (this._holdTimer !== undefined) {
      window.clearTimeout(this._holdTimer);
      this._holdTimer = undefined;
    }
  }

  private _clearTap(): void {
    if (this._tapTimer !== undefined) {
      window.clearTimeout(this._tapTimer);
      this._tapTimer = undefined;
    }
  }
}
