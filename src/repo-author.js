import { LitElement, html, css } from 'lit';
import { repoRowStyles } from './repo-styles.js';

export class RepoAuthor extends LitElement {
  static styles = [
    repoRowStyles,
    css`
      :host {
        display: table-cell;
      }
    `
  ];

  render() {
    return html`<span class="content"><slot></slot></span>`;
  }
}

customElements.define('repo-author', RepoAuthor);
