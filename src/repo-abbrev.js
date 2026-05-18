import { RepoLabelRow } from './repo-label-row.js';

export class RepoAbbrev extends RepoLabelRow {
  constructor() {
    super();
    this.label = 'Abbrev';
  }
}

customElements.define('repo-abbrev', RepoAbbrev);
