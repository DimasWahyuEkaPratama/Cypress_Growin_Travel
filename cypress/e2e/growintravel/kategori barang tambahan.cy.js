Cypress.on('uncaught:exception', (err, runnable) => {
    // Agar error 'year' atau 'F is not defined' tidak membuat test gagal
    return false;
  });
describe('Login Growin Travel', () => {

    Cypress.on('uncaught:exception', (err, runnable) => {
        if (
            err.message.includes('fs is not defined') ||
            err.message.includes('Identifier \'year\' has already been declared')
          ) {
            return false
          }
        })

it('should login with valid credentials', () => {
    cy.visit('https://growintravel.com/admin/additional-services?page=1&perPage=', { timeout: 1200000 });
    
    cy.wait(1000)
    cy.get('#login-form > :nth-child(1) > input').type('admin123@gmail.com', {delay: 10})
    cy.get('#login-password').type('Admin@123', {delay: 10})
    cy.get('#login-btn').click()
    cy.wait(1000)
    cy.get('.swal2-popup').should('contain', 'Login Successful')
    cy.wait(400)
    cy.get('.swal2-confirm').click()

    // masuk ke menu kategori barang
    cy.get(':nth-child(3) > .collapsed').click()
    cy.wait(1000)
    cy.contains('Kategori Barang Tambahan').click()
    cy.wait(1000)

    // masuk ke menu tambah 
    cy.get('.btn').click()
    cy.get('#additional_service_category_name').type('pakaian')
    cy.get('#submitButton').click()
    cy.get('.swal2-popup').should('contain', 'Berhasil')
    cy.wait(400)
    cy.get('.swal2-confirm').click()

    //edit
    cy.get(':nth-child(1) > .text-center > .list-unstyled > .me-2 > a > .feather').click()
    cy.get('#additional_service_category_name').clear().type('jaket')
    cy.get('#submitButton').click()
    cy.get('.swal2-popup').should('contain', 'Berhasil')
    cy.wait(400)
    cy.get('.swal2-confirm').click()

    // search
    cy.get('#searchName').type('jaket')
    cy.wait(1500)
    cy.get('#searchName').clear()

    // urutkan
    cy.get('#sortFilterDropdown').click()
    cy.contains('Nama A-Z').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Nama Z-A').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Terbaru').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Terlama').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Setelan Awal').click()
    

    // hapus
    cy.get(':nth-child(1) > .text-center > .list-unstyled > :nth-child(2) > a > .feather').click()
    cy.get('.swal2-popup').should('contain', 'Apakah Anda yakin')
    cy.wait(400)
    cy.get('.swal2-confirm').click()
    cy.get('.swal2-popup').should('contain', 'Terhapus!')
    cy.get('.swal2-confirm').click()
  })
})