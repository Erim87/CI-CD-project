Cypress.Commands.add('giris', (email,password) => {
  cy.visit('https://www.edu.goit.global/account/login');
  cy.get('#user_email').type(email);
  cy.get('#user_password').type(password);
  cy.get('.eckniwg2').click();
cy.get('#open-navigation-menu-mobile', {timeout:30000}).should('be.visible').click();
cy.contains('Log out').click();



  
})