import '../../../src/repo-name.js';

describe('repo-name', () => {
  it('renders label and slot content', () => {
    cy.mount('<repo-name>My Package</repo-name>');
    cy.get('repo-name').shadow().contains('Name');
    cy.get('repo-name').contains('My Package');
  });
});
