import { RepoLabelRow } from './repo-label-row.js';

export class RepoName extends RepoLabelRow {
  constructor() {
    super();
    this.label = 'Name';
  }
}

customElements.define('repo-name', RepoName);
