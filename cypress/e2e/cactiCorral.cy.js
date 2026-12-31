describe('Cacti Corral', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it(
    'should open the Cacti Corral page and view a github code sample',
    {
      retries: {
        runMode: 2,
      },
    },
    () => {
      cy.stubGithubReadme('cacti-corral');
      cy.contains('a', 'Cacti Corral').click();
      cy.assertGithubReadmeLoaded('cacti-corral');
    }
  );
});
