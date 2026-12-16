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
    position: relative;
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
    /* Fixed, somewhat larger room name (SPEC.md round 5, not configurable). */
    font-size: 1.5rem;
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: var(--ha-line-height-condensed, 1.3);
  }

  /* Icon + title: one shared tap area for header_*_action. */
  .header-main {
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    max-width: 100%;
    border-radius: 12px;
    outline: none;
  }

  .header-main.actionable {
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
    -webkit-tap-highlight-color: transparent;
  }

  .header-main.actionable:focus-visible {
    box-shadow: 0 0 0 2px var(--primary-color);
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

  /* ------------------------------------------------ chips and tiles */

  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  /* Equal-width tiles that wrap responsively. */
  .tiles {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
    gap: 6px;
  }

  .chip,
  .tile {
    box-sizing: border-box;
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

  .chip ha-icon,
  .tile ha-icon {
    color: var(--arc-neutral-icon);
    transition: color 180ms ease-in-out;
  }

  .chip.tint ha-icon,
  .chip.active ha-icon,
  .tile.tint ha-icon,
  .tile.active ha-icon {
    color: var(--item-color);
  }

  .chip.active,
  .tile.active {
    background: color-mix(in srgb, var(--item-color) 20%, transparent);
  }

  .chip:hover,
  .tile:hover {
    filter: brightness(0.97);
  }

  .chip:active,
  .tile:active {
    transform: scale(0.97);
  }

  .chip:focus-visible,
  .tile:focus-visible,
  .scene:focus-visible,
  .row-main:focus-visible,
  .row-info:focus-visible,
  .panel-close:focus-visible,
  .panel-action:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 2px;
  }

  /* Chip row: small pills with pure measurement / status values. */
  .chip {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    height: 32px;
    padding: 0 12px 0 8px;
    border-radius: 16px;
  }

  .chip ha-icon {
    --mdc-icon-size: 18px;
  }

  .chip .value {
    font-size: var(--ha-font-size-s, 13px);
    font-weight: var(--ha-font-weight-medium, 500);
    white-space: nowrap;
  }

  /*
   * Tile row: compact tiles (the only tile style) – small icon on the left,
   * label and optional status line on the right, so several room cards fit
   * on one dashboard.
   */
  .tile {
    min-width: 0;
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 8px;
    min-height: 44px;
    padding: 6px 10px 6px 6px;
    border-radius: 10px;
  }

  /* Plant tile: always a coloured background (plant_background_color / plant_problem_color). */
  .tile.has-bg {
    background: color-mix(in srgb, var(--tile-bg-color) 24%, transparent);
  }

  .tile-icon {
    flex: none;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    background: color-mix(in srgb, var(--primary-text-color, #212121) 6%, transparent);
  }

  .tile.active .tile-icon,
  .tile.tint .tile-icon {
    background: color-mix(in srgb, var(--item-color) 20%, transparent);
  }

  .tile-icon ha-icon {
    --mdc-icon-size: 18px;
  }

  .tile-text {
    display: flex;
    flex-direction: column;
    min-width: 0;
    max-width: 100%;
  }

  .tile-label,
  .tile-status {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .tile-label {
    font-size: 13px;
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 1.25;
    letter-spacing: -0.01em;
  }

  .tile-status {
    font-size: 11px;
    color: var(--secondary-text-color);
    line-height: 1.25;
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

  /* -------------------------------------------- in-card selection list */

  /* Dims the card; clicking it (outside the panel) closes the list. */
  .overlay {
    position: absolute;
    inset: 0;
    z-index: 2;
    display: flex;
    align-items: flex-end;
    padding: 8px;
    box-sizing: border-box;
    /* Same scrim as Home Assistant dialogs – darkens in light and dark themes. */
    background: var(--mdc-dialog-scrim-color, rgba(0, 0, 0, 0.32));
    animation: overlay-in 150ms ease-out;
  }

  @keyframes overlay-in {
    from {
      opacity: 0;
    }
  }

  /* Bottom sheet inside the card. */
  .panel {
    width: 100%;
    max-height: 100%;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    outline: none;
    border-radius: var(--ha-card-border-radius, 12px);
    background: var(--ha-card-background, var(--card-background-color));
    color: var(--primary-text-color);
    box-shadow: var(--ha-card-box-shadow, 0 2px 12px rgba(0, 0, 0, 0.25));
    animation: panel-in 180ms ease-out;
  }

  @keyframes panel-in {
    from {
      transform: translateY(16px);
      opacity: 0;
    }
  }

  .panel-header {
    flex: none;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 6px 4px 2px 14px;
  }

  .panel-title {
    font-size: var(--ha-font-size-l, 1.1rem);
    font-weight: var(--ha-font-weight-medium, 500);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .panel-close,
  .row-info {
    flex: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    padding: 0;
    border: none;
    border-radius: 50%;
    background: transparent;
    color: var(--secondary-text-color);
    cursor: pointer;
  }

  .panel-close:hover,
  .row-info:hover {
    background: var(--arc-neutral-bg);
  }

  .panel-list {
    flex: 1 1 auto;
    min-height: 0;
    overflow-y: auto;
    list-style: none;
    margin: 0;
    padding: 0 4px;
  }

  .row {
    display: flex;
    align-items: center;
    gap: 2px;
  }

  .row-main {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 44px;
    padding: 4px 10px;
    border: none;
    border-radius: 8px;
    background: transparent;
    color: var(--primary-text-color);
    font: inherit;
    font-size: var(--ha-font-size-m, 14px);
    text-align: start;
    cursor: pointer;
  }

  .row-main:hover {
    background: var(--arc-neutral-bg);
  }

  .row-main:active {
    background: color-mix(in srgb, var(--primary-color) 14%, transparent);
  }

  .row-main[disabled] {
    opacity: 0.5;
    cursor: default;
  }

  .row-main ha-state-icon {
    flex: none;
    color: var(--arc-neutral-icon);
  }

  .row.active .row-main ha-state-icon {
    color: var(--item-color, var(--primary-color));
  }

  .row-name {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .row-state {
    flex: none;
    color: var(--secondary-text-color);
    font-size: var(--ha-font-size-s, 13px);
  }

  .panel-hint {
    flex: none;
    padding: 4px 14px 0;
    color: var(--secondary-text-color);
    font-size: var(--ha-font-size-s, 12px);
  }

  .panel-actions {
    flex: none;
    display: flex;
    gap: 8px;
    padding: 8px 12px 12px;
  }

  .panel-action {
    flex: 1;
    min-height: 36px;
    border: 1px solid var(--divider-color, transparent);
    border-radius: 18px;
    background: var(--arc-neutral-bg);
    color: var(--primary-text-color);
    font: inherit;
    font-size: var(--ha-font-size-s, 13px);
    font-weight: var(--ha-font-weight-medium, 500);
    cursor: pointer;
  }

  .panel-action:hover {
    filter: brightness(0.97);
  }

  .panel-action:active {
    background: color-mix(in srgb, var(--primary-color) 20%, transparent);
  }

  /* Without hint / actions the list needs a little bottom spacing. */
  .panel-list:last-child {
    padding-bottom: 8px;
  }
`;
