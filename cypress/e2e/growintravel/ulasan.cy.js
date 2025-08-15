Cypress.on('uncaught:exception', (err, runnable) => {
    // Agar error 'year' atau 'F is not defined' tidak membuat test gagal
    return false;
  });
describe('Ulasan', () => {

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

    cy.wait(1000)
    cy.get('#login-form > :nth-child(1) > input').type('admin123@gmail.com', {delay: 10})
    cy.get('#login-password').type('Admin@123', {delay: 10})
    cy.get('#login-btn').click()
    cy.get('.swal2-popup').should('contain', 'Login Successful')
    cy.wait(400)
    cy.get('.swal2-confirm').click()
    cy.wait(1000)

    // masuk ke menu ulasan
    cy.get(':nth-child(14) > .nav-link').click()
    cy.wait(1500)
    // search
    cy.get('#searchName').type('Trip to Malang')
    cy.wait(2000)
    cy.get('#searchName').clear()

    // pilih rating
    cy.get('#ratingFilterDropdown').click()
    cy.get(':nth-child(2) > .dropdown > .dropdown-menu > :nth-child(3) > .dropdown-item').click()
    cy.wait(1500)
    cy.get('#ratingFilterDropdown').click()
    cy.get(':nth-child(2) > .dropdown > .dropdown-menu > :nth-child(4) > .dropdown-item').click()
    cy.wait(1500)
    cy.get('#ratingFilterDropdown').click()
    cy.get(':nth-child(2) > .dropdown > .dropdown-menu > :nth-child(5) > .dropdown-item').click()
    cy.wait(1500)
    cy.get('#ratingFilterDropdown').click()
    cy.get(':nth-child(2) > .dropdown > .dropdown-menu > :nth-child(6) > .dropdown-item').click()
    cy.wait(1500)
    cy.get('#ratingFilterDropdown').click()
    cy.get(':nth-child(2) > .dropdown > .dropdown-menu > :nth-child(7) > .dropdown-item').click()
    cy.wait(1500)
    cy.get('#ratingFilterDropdown').click()
    cy.get(':nth-child(2) > .dropdown > .dropdown-menu > :nth-child(2) > .dropdown-item').click()

    // urutkan
    cy.get('#sortFilterDropdown').click()
    cy.contains('Nama A-Z').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Nama Z-A').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Rating Rendah ke Tinggi').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Rating Tinggi ke Rendah').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Setelan Awal').click()

    cy.get('#PackageTypeFilterDropdown').click()
    cy.get(':nth-child(4) > .dropdown > .dropdown-menu > :nth-child(2) > .dropdown-item').click()
    cy.wait(1500)
    cy.get('#PackageTypeFilterDropdown').click()
    cy.get(':nth-child(4) > .dropdown > .dropdown-menu > :nth-child(3) > .dropdown-item').click()
    
    // icon mata
    cy.get(':nth-child(1) > :nth-child(5) > .list-unstyled > .me-2 > a > .feather').click()
    cy.wait(2000)
    cy.get('#kembali').click()
    
})
})