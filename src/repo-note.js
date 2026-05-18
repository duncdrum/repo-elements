import { RepoLabelRow } from './repo-label-row.js';

export class RepoNote extends RepoLabelRow {
  constructor() {
    super();
    this.label = 'Note';
  }
}

customElements.define('repo-note', RepoNote);
