import { LitElement, html, css } from 'lit';
import { repoRowStyles } from './repo-styles.js';

export class RepoAvailable extends LitElement {
  static styles = [
    repoRowStyles,
    css`
      :host {
        display: table;
      }

      .content,
      .label {
        color: var(--wa-color-warning, #ff9800);
        font-weight: 500;
        padding: 4px 0;
      }

      .updateBadge {
        background: var(--wa-color-warning-bold, #f57c00);
        color: var(--wa-color-warning-soft, #fff3e0);
        padding: 4px 6px;
        text-align: center;
        z-index: 100;
        margin-left: -104px;
      }
    `
  ];

  render() {
    return html`
      <span class="updateBadge">updated</span>
      <span class="label">Latest Version</span>
      <span class="content"><slot></slot></span>
    `;
  }
}

customElements.define('repo-available', RepoAvailable);
