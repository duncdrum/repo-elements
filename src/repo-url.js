import { RepoLabelRow } from './repo-label-row.js';

export class RepoUrl extends RepoLabelRow {
  constructor() {
    super();
    this.label = 'URL';
  }
}

customElements.define('repo-url', RepoUrl);
