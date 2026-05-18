describe('repo-elements smoke', () => {
  it('registers all repo-* custom elements', () => {
    const components = Cypress.env('components') || [];
    expect(components.length).to.be.greaterThan(10);
    components.forEach(({ tag }) => {
      cy.mount(`<${tag}></${tag}>`);
      cy.get(tag).should('exist');
    });
  });
});
