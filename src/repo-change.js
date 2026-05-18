import { LitElement, html, css } from 'lit';
import { repoRowStyles } from './repo-styles.js';

export class RepoChange extends LitElement {
  static styles = [
    repoRowStyles,
    css`
      ::slotted(ul) {
        padding: 0 12px;
      }
    `
  ];

  render() {
    return html`<span class="content"><slot></slot></span>`;
  }
}

customElements.define('repo-change', RepoChange);
