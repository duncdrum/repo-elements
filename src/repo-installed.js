import { RepoLabelRow } from './repo-label-row.js';

export class RepoInstalled extends RepoLabelRow {
  constructor() {
    super();
    this.label = 'Installed';
  }
}

customElements.define('repo-installed', RepoInstalled);
