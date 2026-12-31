describe('Contact modal', () => {
  beforeEach(() => {
    cy.intercept('POST', 'https://formspree.io/**', {
      statusCode: 200,
      body: { ok: true },
    }).as('formspree');
    cy.visit('/');
  });

  it('opens from the landing page, shows its contents, and closes with Escape', () => {
    cy.findByRole('button', { name: 'work with me' }).click();
    cy.findByRole('dialog', { name: "let's talk" }).should('be.visible');
    cy.findByRole('heading', { name: "let's talk" }).should('be.visible');
    cy.findByLabelText('name').should('be.visible');
    cy.findByLabelText('email').should('be.visible');
    cy.findByLabelText('message').should('be.visible');
    cy.findByRole('button', { name: 'send' }).should('be.visible');
    cy.findByLabelText('name').type('{esc}');
    cy.findByRole('dialog', { name: "let's talk" }).should('not.exist');
  });

  it('closes with the close button', () => {
    cy.findByRole('button', { name: 'work with me' }).click();
    cy.findByRole('dialog', { name: "let's talk" }).should('be.visible');
    cy.findByRole('button', { name: 'Close contact form' }).click();
    cy.findByRole('dialog', { name: "let's talk" }).should('not.exist');
  });
});
