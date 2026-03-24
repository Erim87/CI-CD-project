class Login {
  // Element seçicileri
  emailInput() {
    return cy.get('input[name="email"]');
  }

  passwordInput() {
    return cy.get('input[name="password"]');
  }

  loginButton() {
    return cy.get('button[type="submit"]');
  }

  // Sayfa işlemleri
  visit() {
    cy.visit('https://www.edu.goit.global/account/login'); // URL'i kendi site adresinle değiştir
  }

  fillEmail(email) {
    this.emailInput().should('be.visible').type(email);
  }

  fillPassword(password) {
    this.passwordInput().should('be.visible').type(password);
  }

  submit() {
    this.loginButton().should('be.visible').click();
  }

  login(email, password) {
    this.fillEmail(email);
    this.fillPassword(password);
    this.submit();
  }
}
export default new Login();

