import { RepoLabelRow } from './repo-label-row.js';

export class RepoLicense extends RepoLabelRow {
  constructor() {
    super();
    this.label = 'License';
  }
}

customElements.define('repo-license', RepoLicense);
