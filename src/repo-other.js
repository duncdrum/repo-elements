import { LitElement, html } from 'lit';
import { repoRowStyles } from './repo-styles.js';

export class RepoOther extends LitElement {
  static styles = repoRowStyles;

  render() {
    return html`<span class="content"><slot></slot></span>`;
  }
}

customElements.define('repo-other', RepoOther);
