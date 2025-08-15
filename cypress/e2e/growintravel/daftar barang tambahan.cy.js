Cypress.on('uncaught:exception', (err, runnable) => {
    // Agar error 'year' atau 'F is not defined' tidak membuat test gagal
    return false;
  });
describe('Daftar barang tambahan', () => {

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

    // masuk ke menu daftar barang tambahan 
    cy.get(':nth-child(3) > .collapsed').click()
    cy.contains('Daftar Barang Tambahan').click()
    cy.wait(1000)

    // tambah
    cy.get('.btn').click()
    cy.get('#additional_name').type('Jaket Parasut')
    cy.get('#categoryDropdown').click()
    cy.contains('Clothes').click()

    cy.get('input[type=file]').eq(1)
    .selectFile('cypress/fixtures/kupon diskon.jpeg', { force: true })
    cy.get('input[type=file]').eq(0)
    .selectFile('cypress/fixtures/jaket parasut.jpeg', { force: true })
    cy.get('#submitButton').click()
    cy.get('.swal2-popup').should('contain', 'Berhasil!')
    cy.wait(400)
    cy.get('.swal2-confirm').click()

    // edit
    cy.get(':nth-child(1) > .text-center > .list-unstyled > .me-2 > a > .feather').click()
    cy.get('#additional_name').clear().type('jaket gelembung')
    cy.get('#categoryDropdown').click()
    cy.contains('Clothes').click()
    cy.get('#submitButton').click()
    cy.get('.swal2-popup').should('contain', 'Berhasil!')
    cy.wait(400)
    cy.get('.swal2-confirm').click()

    // search
    cy.get('#searchName').type('jaket gelembung')
    cy.wait(1500)
    cy.get('#searchName').clear()

    //  search pilih kategori
    cy.get('#AdditionalCategoryFilterDropdown').click()
    cy.contains('Clothes').click()
    cy.wait(1500)
    cy.get('#AdditionalCategoryFilterDropdown').click()
    cy.get(':nth-child(2) > .dropdown > .dropdown-menu > :nth-child(3) > .dropdown-item').click()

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


    //hapus
    cy.get(':nth-child(1) > .text-center > .list-unstyled > :nth-child(2) > a > .feather').click()
    cy.get('.swal2-confirm').click()
    cy.get('.swal2-popup').should('contain', 'Terhapus')
    cy.wait(400)
    cy.get('.swal2-confirm').click()



})
})