Cypress.on('uncaught:exception', (err, runnable) => {
    // Agar error 'year' atau 'F is not defined' tidak membuat test gagal
    return false;
  });
describe('Wisatawan', () => {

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

    // masuk ke menu wisatawan
    cy.get(':nth-child(10) > .nav-link').click()
    cy.wait(1500)
    
    // search
    cy.get('#searchName').type('wahyu')
    cy.wait(2000)
    cy.get('#searchName').clear()

    // pilih negara
    cy.get('#nationalityDropdown').click()
    cy.contains('indoneia').click()
    cy.wait(1500)
    cy.get('#nationalityDropdown').click()
    cy.contains('Indonesia').click()
    cy.wait(1500)
    cy.get('#nationalityDropdown').click()
    cy.contains('Indonesian').click()
    cy.wait(1500)
    cy.get('#nationalityDropdown').click()
    cy.contains('Luxembourg').click()
    cy.wait(1500)
    cy.get('#nationalityDropdown').click()
    cy.contains('Malawi').click()
    cy.wait(1500)
    cy.get('#nationalityDropdown').click()
    cy.contains('Malaysia').click()
    cy.wait(1500)
    cy.get('#nationalityDropdown').click()
    cy.contains('Montenegro').click()
    cy.wait(1500)
    cy.get('#nationalityDropdown').click()
    cy.contains('Saint Helena').click()
    cy.wait(1500)
    cy.get('#nationalityDropdown').click()
    cy.get(':nth-child(2) > .dropdown > .dropdown-menu > :nth-child(3) > .dropdown-item').click()
  
    // urutkan
    cy.get('#sortFilterDropdown').click()
    cy.contains('Email A-Z').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Email Z-A').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Nama A-Z').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Nama Z-A').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Negara A-Z').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Negara Z-A').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Terbaru').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Terlama').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Setelan Awal').click()

    // icon mata
    cy.get(':nth-child(1) > .text-center > .list-unstyled > .me-2 > a > .feather').click()
    cy.wait(2000)
    cy.get('#kembali').click()

    // hapus
    cy.get(':nth-child(1) > .text-center > .list-unstyled > :nth-child(2) > a > .feather').click()
    cy.get('.swal2-popup').should('contain', 'Apakah Anda yakin')
    cy.wait(400)
    cy.get('.swal2-confirm').click()
    cy.get('.swal2-popup').should('contain', 'Terhapus!')
    cy.get('.swal2-confirm').click()
})
})