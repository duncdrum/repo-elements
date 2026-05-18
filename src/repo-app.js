import { LitElement, html, css } from 'lit';

export class RepoApp extends LitElement {
  static properties = {
    context: { type: String, reflect: true },
    type: { type: String, reflect: true },
    abbrev: { type: String, reflect: true },
    version: { type: String, reflect: true },
    action: { type: String, reflect: true },
    status: { type: String, reflect: true },
    installed: { type: String },
    available: { type: String },
    url: { type: String, reflect: true },
    packageTitle: { type: String, attribute: 'package-title', reflect: true },
    path: { type: String, reflect: true },
    readonly: { type: String, reflect: true }
  };

  static styles = css`
    :host {
      display: block;
      position: relative;
      cursor: pointer;
    }

    :host(:focus) {
      border: none;
      outline: 0;
      box-shadow:
        0 8px 10px 1px rgba(0, 0, 0, 0.14),
        0 3px 14px 2px rgba(0, 0, 0, 0.12),
        0 5px 5px -3px rgba(0, 0, 0, 0.4);
      background: white;
    }

    :host(.update) packagemanager-app ::slotted(repo-version) {
      display: none;
    }
  `;

  get _resolvedContext() {
    if (this.context) return this.context;
    const packages = this.parentElement;
    const host = packages?.parentElement;
    const hostType = host?.getAttribute('type');
    if (hostType === 'launcher' || hostType === 'packagemanager') return hostType;
    return null;
  }

  _viewTag() {
    const ctx = this._resolvedContext;
    if (ctx === 'launcher') return 'launcher-app';
    if (ctx === 'packagemanager') return 'packagemanager-app';
    return null;
  }

  render() {
    const hasViewSlot = this.querySelector('[slot="view"]');

    if (hasViewSlot) {
      return html`
        <slot name="view"></slot>
        <slot></slot>
        <slot name="icon"></slot>
      `;
    }

    const viewTag = this._viewTag();
    if (!viewTag) {
      return html`<slot></slot><slot name="icon"></slot>`;
    }

    if (viewTag === 'launcher-app') {
      return html`
        <launcher-app
          id="launcherItem"
          path=${this.path ?? ''}
          type=${this.type ?? ''}
          status=${this.status ?? ''}
        >
          <slot></slot>
          <slot name="icon" slot="icon"></slot>
        </launcher-app>
      `;
    }

    return html`
      <packagemanager-app
        type=${this.type ?? ''}
        abbrev=${this.abbrev ?? ''}
        version=${this.version ?? ''}
        action=${this.action ?? ''}
        status=${this.status ?? ''}
        installed=${this.installed ?? ''}
        available=${this.available ?? ''}
        url=${this.url ?? ''}
        package-title=${this.packageTitle ?? ''}
        path=${this.path ?? ''}
        readonly=${this.readonly ?? ''}
      >
        <slot></slot>
      </packagemanager-app>
    `;
  }
}

customElements.define('repo-app', RepoApp);
