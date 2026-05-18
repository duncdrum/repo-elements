import '../../../src/repo-icon.js';

describe('repo-icon', () => {
  it('renders image from src attribute', () => {
    cy.mount('<repo-icon src="/demo/icon.svg"></repo-icon>');
    cy.get('repo-icon').shadow().find('img').should('have.attr', 'src', '/demo/icon.svg');
  });
});
