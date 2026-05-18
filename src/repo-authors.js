import { LitElement, html, css } from 'lit';
import { repoRowStyles } from './repo-styles.js';

export class RepoAuthors extends LitElement {
  static properties = {
    src: { type: String, reflect: true }
  };

  static styles = [
    repoRowStyles,
    css`
      .content ::slotted(repo-author) {
        display: table-row;
      }
    `
  ];

  render() {
    return html`
      <span class="label">Author(s)</span>
      <span class="content"><slot></slot></span>
    `;
  }
}

customElements.define('repo-authors', RepoAuthors);
