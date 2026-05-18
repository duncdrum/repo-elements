import { LitElement, html, css } from 'lit';
import '@awesome.me/webawesome/dist/components/button/button.js';
import { repoRowStyles } from './repo-styles.js';

export class RepoVersion extends LitElement {
  static properties = {
    url: { type: String, reflect: true },
    abbrev: { type: String, reflect: true },
    type: { type: String, reflect: true },
    version: { type: String, reflect: true }
  };

  static styles = [
    repoRowStyles,
    css`
      :host {
        margin-bottom: 4px;
      }

      .label {
        width: auto;
        padding-right: 10px;
      }

      .older-version {
        display: table-cell;
        padding-right: 10px;
      }

      slot {
        padding-bottom: 10px;
      }

      wa-button {
        font-size: 10px;
        display: table-cell;
      }
    `
  ];

  connectedCallback() {
    super.connectedCallback();
    if (this._hasOtherParent()) {
      this.dispatchEvent(
        new CustomEvent('attachedVersion', { bubbles: true, composed: true, detail: {} })
      );
    }
  }

  _hasAppParent() {
    return this.parentElement?.nodeName.toLowerCase() === 'repo-app';
  }

  _hasOtherParent() {
    return this.parentElement?.nodeName.toLowerCase() === 'repo-other';
  }

  _triggerInstall() {
    this.dispatchEvent(
      new CustomEvent('requestInstall', {
        bubbles: true,
        composed: true,
        detail: { version: this.version }
      })
    );
  }

  render() {
    if (this._hasAppParent()) {
      return html`
        <span class="label">Version</span>
        <span class="content"><slot></slot></span>
      `;
    }
    if (this._hasOtherParent()) {
      return html`
        <span class="older-version">Version ${this.version ?? ''}</span>
        <wa-button id="install" variant="brand" @click=${this._triggerInstall}>Install</wa-button>
      `;
    }
    return html`<slot></slot>`;
  }
}

customElements.define('repo-version', RepoVersion);
