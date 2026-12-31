describe('Rite Order', () => {
  beforeEach(() => {
    cy.visit('/rite-order');
  });

  it('renders the heading and outbound links with real hrefs', () => {
    cy.findByRole('heading', { level: 1, name: 'rite order' }).should(
      'be.visible'
    );
    cy.findAllByRole('link', { name: /open riteorder\.com/i })
      .should('have.length.at.least', 1)
      .each(($link) => {
        cy.wrap($link)
          .should('have.attr', 'href')
          .and('match', /^https:\/\/riteorder\.com\/?$/);
      });
  });
});
