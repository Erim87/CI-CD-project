class HomePage {
  // Örnek: Ana sayfada görülebilecek bir kullanıcı etiketi
    userProfile() {
    return cy.get('userProfile'); // Kendi selector'unla değiştir
  }

  isUserLoggedIn() {
    this.userProfile().should('be.visible');
}

}
export default new HomePage();

