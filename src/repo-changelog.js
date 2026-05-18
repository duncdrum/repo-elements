import { RepoLabelRow } from './repo-label-row.js';

export class RepoChangelog extends RepoLabelRow {
  constructor() {
    super();
    this.label = 'Changelog';
  }
}

customElements.define('repo-changelog', RepoChangelog);
