import { css } from "lit";

/*
 * All colours and fonts come from Home Assistant theme variables; literal
 * values only appear as last-resort fallbacks inside var().
 */
export const cardStyles = css`
  :host {
    display: block;
    --arc-neutral-bg: color-mix(in srgb, var(--primary-text-color, #212121) 6%, transparent);
    --arc-neutral-icon: var(--state-inactive-color, var(--secondary-text-color, #727272));
  }

  ha-card {
    height: 100%;
    box-sizing: border-box;
    padding: 12px 16px 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    overflow: hidden;
  }

  .header {
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    color: var(--ha-card-header-color, var(--primary-text-color));
    font-family: var(--ha-card-header-font-family, inherit);
    font-size: var(--ha-card-header-font-size, var(--ha-font-size-l, 1.25rem));
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: var(--ha-line-height-condensed, 1.3);
  }

  .header .name {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* Large header icon on a round, lightly tinted surface (area-card style). */
  .header-icon {
    flex: none;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: color-mix(in srgb, var(--arc-icon-color) 18%, transparent);
    color: var(--arc-icon-color);
  }

  .header-icon ha-icon {
    --mdc-icon-size: 28px;
  }

  .status {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .status-item {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    min-width: 44px;
    height: 44px;
    padding: 0 10px;
    box-sizing: border-box;
    border-radius: 22px;
    background: var(--arc-neutral-bg);
    color: var(--primary-text-color);
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
    transition:
      background-color 180ms ease-in-out,
      transform 80ms ease-in-out;
    outline: none;
  }

  .status-item ha-icon {
    --mdc-icon-size: 24px;
    color: var(--arc-neutral-icon);
    transition: color 180ms ease-in-out;
  }

  .status-item.tint ha-icon,
  .status-item.active ha-icon {
    color: var(--item-color);
  }

  .status-item.active {
    background: color-mix(in srgb, var(--item-color) 20%, transparent);
  }

  .status-item:hover {
    filter: brightness(0.97);
  }

  .status-item:active {
    transform: scale(0.96);
  }

  .status-item:focus-visible,
  .scene:focus-visible,
  .dialog-item:focus-visible,
  .dialog-close:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 2px;
  }

  .status-item .value {
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
    white-space: nowrap;
  }

  .scenes {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .scene {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    max-width: 100%;
    min-height: 36px;
    padding: 0 14px 0 10px;
    border: 1px solid var(--divider-color, transparent);
    border-radius: 18px;
    background: var(--arc-neutral-bg);
    color: var(--primary-text-color);
    font: inherit;
    font-size: var(--ha-font-size-s, 13px);
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
    transition:
      background-color 150ms ease-in-out,
      transform 80ms ease-in-out;
  }

  .scene ha-icon {
    --mdc-icon-size: 18px;
    flex: none;
    color: var(--secondary-text-color);
  }

  .scene-name {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* Short tap feedback only – no persistent highlight of the last scene. */
  .scene:active {
    transform: scale(0.96);
    background: color-mix(in srgb, var(--primary-color) 20%, transparent);
  }

  .scene.pressed {
    animation: scene-pressed 400ms ease-out;
  }

  @keyframes scene-pressed {
    from {
      background: color-mix(in srgb, var(--primary-color) 28%, transparent);
    }
    to {
      background: var(--arc-neutral-bg);
    }
  }

  .scene[disabled] {
    opacity: 0.5;
    cursor: default;
  }

  .warning {
    color: var(--error-color);
    padding: 4px 0;
  }

  /* ---------------------------------------------------------- selection */

  .select-dialog {
    padding: 0;
    border: none;
    width: min(420px, calc(100vw - 32px));
    max-height: min(560px, calc(100vh - 64px));
    border-radius: var(--ha-dialog-border-radius, var(--ha-card-border-radius, 12px));
    background: var(--ha-dialog-surface-background, var(--card-background-color, var(--ha-card-background)));
    color: var(--primary-text-color);
    box-shadow: var(--ha-card-box-shadow, 0 8px 24px rgba(0, 0, 0, 0.3));
  }

  .select-dialog::backdrop {
    background: var(--mdc-dialog-scrim-color, rgba(0, 0, 0, 0.32));
  }

  .dialog-content {
    display: flex;
    flex-direction: column;
    padding: 8px 0;
  }

  .dialog-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 4px 8px 4px 20px;
  }

  .dialog-title {
    font-size: var(--ha-font-size-l, 1.25rem);
    font-weight: var(--ha-font-weight-medium, 500);
  }

  .dialog-close {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border: none;
    border-radius: 50%;
    background: transparent;
    color: var(--secondary-text-color);
    cursor: pointer;
  }

  .dialog-list {
    list-style: none;
    margin: 0;
    padding: 0;
    overflow-y: auto;
  }

  .dialog-item {
    display: flex;
    align-items: center;
    gap: 16px;
    width: 100%;
    min-height: 52px;
    padding: 8px 20px;
    border: none;
    background: transparent;
    color: var(--primary-text-color);
    font: inherit;
    text-align: start;
    cursor: pointer;
  }

  .dialog-item:hover {
    background: var(--arc-neutral-bg);
  }

  .dialog-item ha-state-icon {
    flex: none;
    color: var(--state-icon-color, var(--secondary-text-color));
  }

  .item-name {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .item-state {
    flex: none;
    color: var(--secondary-text-color);
    font-size: var(--ha-font-size-s, 13px);
  }
`;
