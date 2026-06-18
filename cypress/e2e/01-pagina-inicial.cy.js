describe('Avaliação de Acessibilidade - SAAE', () => {
  beforeEach(() => {
    cy.visit('https://saae.moradanova.ce.gov.br/');
    cy.get('body').then(($body) => {
      if ($body.find('#gdpr-cookie-accept').length) {
        cy.get('#gdpr-cookie-accept', { timeout: 20000 })
          .should('be.visible')
          .and('not.be.disabled')
          .click();
      }
    });
  });

  it('TC01 - Acessibilidade da Pagina Inicial', { defaultCommandTimeout: 15000, retries: 0 }, () => {
    cy.checkAccessibility(
      null,
      {
        includedImpacts: ['critical', 'serious', 'moderate', 'minor'],
        runOnly: [
          'wcag2a', 'wcag2aa', 'wcag2aaa',
          'wcag21a', 'wcag21aa', 'wcag21aaa',
          'wcag22a', 'wcag22aa', 'wcag22aaa'
        ],
        generateReport: 'detailed'
      })
  });
});