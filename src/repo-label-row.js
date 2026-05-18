import { LitElement, html } from 'lit';
import { repoRowStyles } from './repo-styles.js';

export class RepoLabelRow extends LitElement {
  static properties = {
    label: { type: String }
  };

  static styles = repoRowStyles;

  render() {
    return html`
      <span class="label">${this.label}</span>
      <span class="content"><slot></slot></span>
    `;
  }
}
