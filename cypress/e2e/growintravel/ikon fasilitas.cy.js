Cypress.on('uncaught:exception', (err, runnable) => {
    // Agar error 'year' atau 'F is not defined' tidak membuat test gagal
    return false;
  });
describe('ikon fasilitas', () => {

    Cypress.on('uncaught:exception', (err, runnable) => {
        if (
            err.message.includes('fs is not defined') ||
            err.message.includes('Identifier \'year\' has already been declared')
          ) {
            return false
          }
        })

it('should login with valid credentials', () => {
    cy.visit('https://growintravel.com/admin/icons?page=1&perPage=10', { timeout: 1200000 });

    cy.wait(1000)
    cy.get('#login-form > :nth-child(1) > input').type('admin123@gmail.com', {delay: 10})
    cy.get('#login-password').type('Admin@123', {delay: 10})
    cy.get('#login-btn').click()
    cy.wait(1000)
    cy.get('.swal2-popup').should('contain', 'Login Successful')
    cy.wait(400)
    cy.get('.swal2-confirm').click()

    // masuk ke menu daftar fasilitas
    cy.get(':nth-child(4) > .collapsed').click()
    cy.wait(400)
    cy.contains('Ikon Fasilitas').click()
    cy.wait(1000)

    // tambah 
    cy.get('.btn').click()
    cy.get('#icon_name').type('soda')
    cy.get('.input-group > .btn').click()
    cy.get('#icon-search').type('soda')
    cy.wait(1500)
    cy.get('#icon-grid > :nth-child(3)').click()
    cy.wait(1500)
    cy.get('#submitButton').click()
    cy.get('.swal2-popup').should('contain', 'Berhasil!')
    cy.wait(400)
    cy.get('.swal2-confirm').click()

    // edit
    cy.get(':nth-child(1) > .text-center > .list-unstyled > .me-2 > a > .feather').click()
    cy.get('#icon_name').clear().type('sprite')
    cy.wait(1500)
    cy.get('#submitButton').click()
    cy.get('.swal2-popup').should('contain', 'Berhasil!')
    cy.wait(700)
    cy.get('.swal2-confirm').click()

    // search
    cy.get('#searchName').type('sprite')
    cy.wait(1500)
    cy.get('#searchName').clear()

    // hapus
    cy.get(':nth-child(1) > .text-center > .list-unstyled > :nth-child(2) > a > .feather').click()
    cy.get('.swal2-popup').should('contain', 'Apakah Anda yakin')
    cy.wait(400)
    cy.get('.swal2-confirm').click()
    cy.get('.swal2-popup').should('contain', 'Terhapus!')
    cy.get('.swal2-confirm').click()

})
})