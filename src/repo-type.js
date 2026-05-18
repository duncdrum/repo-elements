import { LitElement, html, css } from 'lit';

export class RepoType extends LitElement {
  static styles = css`
    :host {
      display: block;
      color: var(--wa-color-brand, #2196f3);
      font-size: 14px;
      text-transform: uppercase;
    }

    .content {
      display: block;
    }
  `;

  render() {
    return html`<span class="content"><slot></slot></span>`;
  }
}

customElements.define('repo-type', RepoType);
