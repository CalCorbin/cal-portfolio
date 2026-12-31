describe('Résumé', () => {
  beforeEach(() => {
    cy.visit('/resume');
  });

  it('renders the main heading, key sections, and page title', () => {
    cy.title().should('eq', 'Résumé | Cal Corbin');
    cy.findByRole('heading', { level: 1, name: 'cal corbin' }).should(
      'be.visible'
    );
    cy.findByRole('heading', { level: 2, name: 'experience' }).should(
      'be.visible'
    );
    cy.findByRole('heading', { level: 2, name: 'skills' }).should('be.visible');
    cy.findByRole('heading', { level: 2, name: 'education' }).should(
      'be.visible'
    );
    cy.findByRole('heading', { level: 2, name: 'projects' }).should(
      'be.visible'
    );
  });
});
