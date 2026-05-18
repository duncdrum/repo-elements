import { LitElement, html, css } from 'lit';
import { repoRowStyles } from './repo-styles.js';

export class RepoRequires extends LitElement {
  static properties = {
    semverMin: { type: String }
  };

  static styles = [
    repoRowStyles,
    css`
      .requires {
        display: table-cell;
      }
    `
  ];

  render() {
    return html`
      <span class="label">Requires</span>
      <span class="requires">eXist-db ${this.semverMin ?? ''}</span>
      <span class="content"><slot></slot></span>
    `;
  }
}

customElements.define('repo-requires', RepoRequires);
