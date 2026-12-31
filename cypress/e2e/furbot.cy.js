describe('Furbot', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it(
    'should open the furbot project and view the github code example',
    {
      retries: {
        runMode: 2,
      },
    },
    () => {
      cy.stubGithubReadme('furbot');
      cy.contains('a', 'Furbot: The Discord Bot').click();
      cy.assertGithubReadmeLoaded('furbot');
    }
  );
});
