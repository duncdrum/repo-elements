import { RepoLabelRow } from './repo-label-row.js';

export class RepoWebsite extends RepoLabelRow {
  constructor() {
    super();
    this.label = 'Website';
  }
}

customElements.define('repo-website', RepoWebsite);
