// <reference types="@testing-library/cypress" />
/// <reference types="cypress" />

import '@testing-library/cypress/add-commands';

// Custom command for asserting Github code example loaded
Cypress.Commands.add('assertGithubCodeExampleLoaded', () => {
  cy.origin('https://github.com', () => {
    cy.get('div[data-testid="blob-size"]').should('be.visible');
  });
});

