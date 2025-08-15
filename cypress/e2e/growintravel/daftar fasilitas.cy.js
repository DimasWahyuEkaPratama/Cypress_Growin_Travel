Cypress.on('uncaught:exception', (err, runnable) => {
    // Agar error 'year' atau 'F is not defined' tidak membuat test gagal
    return false;
  });
describe('Daftar fasilitas', () => {

    Cypress.on('uncaught:exception', (err, runnable) => {
        if (
            err.message.includes('fs is not defined') ||
            err.message.includes('Identifier \'year\' has already been declared')
          ) {
            return false
          }
        })

it('should login with valid credentials', () => {
    cy.visit('https://growintravel.com/admin/amenities?page=1&perPage=10', { timeout: 1200000 });

    cy.wait(1000)
    cy.get('#login-form > :nth-child(1) > input').type('admin123@gmail.com', {delay: 40})
    cy.get('#login-password').type('Admin@123', {delay: 40})
    cy.get('#login-btn').click()
    cy.wait(1000)
    cy.get('.swal2-popup').should('contain', 'Login Successful')
    cy.wait(400)
    cy.get('.swal2-confirm').click()

    // masuk ke menu daftar fasilitas
    cy.get(':nth-child(4) > .collapsed').click()
    cy.wait(1000)
    cy.contains('Daftar Fasilitas').click()
    cy.wait(400)

    // tambah
    cy.get('.btn').click()
    cy.get('#amenity_name').type('sprite')
    cy.get('#typeDropdown').click()
    cy.contains('Exclude').click()
    cy.get('#selected-icon-display').click()
    cy.get('#iconResults > :nth-child(1)').click()
    cy.wait(1000)
    cy.get('#submitButton').click()
    cy.get('.swal2-popup').should('contain', 'Berhasil!')
    cy.wait(400)
    cy.get('.swal2-confirm').click()

    // edit
    cy.get(':nth-child(1) > .text-center > .list-unstyled > .me-2 > a > .feather').click()
    cy.wait(400)
    cy.get('#amenity_name').clear().type('soda')
    cy.get('#typeDropdown').click()
    cy.contains('Include').click()
    cy.wait(400)
    cy.get('#submitButton').click()
    cy.get('.swal2-popup').should('contain', 'Berhasil!')
    cy.wait(700)
    cy.get('.swal2-confirm').click()

    // search
    cy.get('#searchName').type('soda', {delay: 30})
    cy.wait(1500)
    cy.get('#searchName').clear()

    // pilih jenis fasilitas
    cy.get('#amenityTypeDropdown').click()
    cy.contains('Include').click()
    cy.wait(1500)
    cy.get('#amenityTypeDropdown').click()
    cy.contains('Exclude').click()
    cy.wait(1500)
    cy.get('#amenityTypeDropdown').click()
    cy.get(':nth-child(2) > .dropdown > .dropdown-menu > :nth-child(2) > .dropdown-item').click()

    // urutkan
    cy.get('#sortFilterDropdown').click()
    cy.contains('A-Z').click()
    cy.wait(1500)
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
    cy.contains('Z-A').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.get(':nth-child(3) > .dropdown > .dropdown-menu > :nth-child(2) > .dropdown-item').click()
    cy.wait(1500)

    // hapus
    cy.wait(1500)
    cy.get(':nth-child(1) > .text-center > .list-unstyled > :nth-child(2) > a > .feather').click()
    cy.get('.swal2-popup').should('contain', 'Apakah Anda yakin')
    cy.wait(400)
    cy.get('.swal2-confirm').click()
    cy.get('.swal2-popup').should('contain', 'Terhapus!')
    cy.get('.swal2-confirm').click()

})
})