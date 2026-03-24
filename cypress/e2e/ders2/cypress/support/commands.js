Cypress.Commands.add('login', (email, password) => {

  cy.visit('https://www.edu.goit.global/account/login');
  cy.get('#user_email').type(email);
  cy.get('#user_password').type(password);
  cy.get('.eckniwg2').click();
  cy.get('#open-navigation-menu-mobile').click();
  cy.get(':nth-child(12) > .next-bve2vl').click();
});