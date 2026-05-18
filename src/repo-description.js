import { RepoLabelRow } from './repo-label-row.js';

export class RepoDescription extends RepoLabelRow {
  constructor() {
    super();
    this.label = 'Description';
  }
}

customElements.define('repo-description', RepoDescription);
