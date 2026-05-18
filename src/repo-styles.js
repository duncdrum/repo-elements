import { css } from 'lit';

export const repoRowStyles = css`
  :host {
    display: table-row;
    padding: 0;
    margin: 0;
  }

  .label {
    display: table-cell;
    width: 120px;
    font-weight: 500;
  }

  .content {
    display: table-cell;
  }
`;
