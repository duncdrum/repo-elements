import { LitElement, html, css } from 'lit';

export class RepoIcon extends LitElement {
  static properties = {
    src: { type: String, reflect: true }
  };

  static styles = css`
    :host {
      display: inline-block;
      position: relative;
    }

    img {
      display: inline-block;
      width: 64px;
    }
  `;

  render() {
    return html`<img src=${this.src ?? ''} alt="" /><slot></slot>`;
  }
}

customElements.define('repo-icon', RepoIcon);
