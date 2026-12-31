// <reference types="@testing-library/cypress" />
/// <reference types="cypress" />

import '@testing-library/cypress/add-commands';

const githubReadmes = {
  furbot: {
    fixture: 'github/furbot.html',
    readmeText: 'Furbot the Discord Bot',
  },
  'cacti-corral': {
    fixture: 'github/cacti-corral.html',
    readmeText: 'A game of Cacti Corral has 3 rounds',
  },
  elevatorGame: {
    fixture: 'github/elevatorGame.html',
    readmeText:
      'Ride on elevators with heroes from Star Trek: Next Generation.',
  },
} as const;

type GithubReadmeRepo = keyof typeof githubReadmes;

Cypress.Commands.add('assertGithubCodeExampleLoaded', () => {
  cy.origin('https://github.com', () => {
    cy.get('div[data-testid="blob-size"]').should('be.visible');
  });
});

Cypress.Commands.add('stubGithubReadme', (repo: GithubReadmeRepo) => {
  cy.intercept('GET', `https://github.com/CalCorbin/${repo}*`, {
    fixture: githubReadmes[repo].fixture,
    headers: { 'content-type': 'text/html; charset=utf-8' },
  }).as('githubReadme');
});

Cypress.Commands.add('assertGithubReadmeLoaded', (title: GithubReadmeRepo) => {
  const { readmeText } = githubReadmes[title];

  cy.origin(
    'https://github.com',
    { args: { title, readmeText } },
    ({ title, readmeText }) => {
      cy.get('body').should(($body) => {
        expect(
          $body.text(),
          'GitHub served a rate-limit or error page instead of the README. Stub the GitHub document request with cy.intercept and a README fixture, then assert the README content.'
        ).not.to.include('You have exceeded a secondary rate limit.');
      });
      cy.get('[data-testid="repo-name-link"]')
        .should('be.visible')
        .and('have.text', title);
      cy.contains(readmeText).should('be.visible');
    }
  );
});
