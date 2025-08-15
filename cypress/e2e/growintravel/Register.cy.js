Cypress.on('uncaught:exception', (err, runnable) => {
    // Agar error 'year' atau 'F is not defined' tidak membuat test gagal
    return false;
  });
describe('Regiter Growin Travel', () => {

    Cypress.on('uncaught:exception', (err, runnable) => {
        if (
            err.message.includes('fs is not defined') ||
            err.message.includes('Identifier \'year\' has already been declared')
          ) {
            return false
          }
        })

it('should login with valid credentials', () => {
    cy.visit('https://growintravel.com/login', { timeout: 1200000 });

    // masuk ke menun register
    cy.get(':nth-child(6) > .switch-form-link').click()
    cy.get('.register-form > :nth-child(2) > input').type('wahyu', {delay: 20})
    cy.get('.register-form > :nth-child(3) > input').type('wahyu@gmail.com', {delay: 20})
    cy.get('#password').type('Password@123', {delay: 20})
    cy.get('#password_confirmation').type('Password@123', {delay: 20})
    cy.get('.register-form > .auth-button').click()
})
})