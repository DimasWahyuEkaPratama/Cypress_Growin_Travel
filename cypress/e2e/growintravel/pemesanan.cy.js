Cypress.on('uncaught:exception', (err, runnable) => {
    // Agar error 'year' atau 'F is not defined' tidak membuat test gagal
    return false;
  });
describe('Pemesanan Growin Travel', () => {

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

    // masuk ke menu pemesanan
    cy.wait(500)
    cy.get(':nth-child(8) > .nav-link').click()
    cy.wait(1500)

    //  edit
    cy.get(':nth-child(1) > .text-center > .list-unstyled > :nth-child(2) > a > .feather').click()
    cy.wait(2000)
    cy.get('.status-selesai').click()
    cy.wait(500)
    cy.get('.swal2-popup').should('contain', 'Ubah Status Pemesanan')
    cy.wait(1000)
    cy.get('.swal2-confirm').click()
    cy.get('#submitButton').click()
    cy.wait(1000)
    cy.get('.swal2-popup').should('contain','Berhasil!')
    cy.wait(400)
    cy.get('.swal2-confirm').click()



    // search
    cy.get('#searchName').type('Admin User')
    cy.wait(1500)
    cy.get('#searchName').clear()

    // pilih musim
    cy.get('#seasonFilterDropdown').click()
    cy.contains('Musim Liburan').click()
    cy.wait(1500)
    cy.get('#seasonFilterDropdown').click()
    cy.contains('Musim Normal').click()
    cy.wait(1500)
    cy.get('#seasonFilterDropdown').click()
    cy.get(':nth-child(2) > .dropdown > .dropdown-menu > :nth-child(2) > .dropdown-item').click()

    // tanggal
    cy.get('#bookingDateFilterDropdown').click()
    cy.get('#daterange').click()
    cy.get('.flatpickr-calendar .flatpickr-day').contains('1').click()
    cy.get('.flatpickr-calendar .flatpickr-day').contains('10').click()
    cy.wait(2000)
    cy.get(':nth-child(3) > .dropdown > .dropdown-menu > :nth-child(2) > .dropdown-item').click()

    // pilih kategori
    cy.get('#packageCategoryFilterDropdown').click()
    cy.contains('Open Trip').click()
    cy.wait(1500)
    cy.get('#packageCategoryFilterDropdown').click()
    cy.contains('Private Trip').click()
    cy.wait(1500)
    cy.get('#packageCategoryFilterDropdown').click()
    cy.get(':nth-child(4) > .dropdown > .dropdown-menu > :nth-child(2) > .dropdown-item').click()

    // pilih status
    cy.get('#statusFilterDropdown').click()
    cy.contains('Completed').click()
    cy.wait(1500)
    cy.get('#statusFilterDropdown').click()
    cy.contains('Half Paid').click()
    cy.wait(1500)
    cy.get('#statusFilterDropdown').click()
    cy.contains('On Proccess').click()
    cy.wait(1500)
    cy.get('#statusFilterDropdown').click()
    cy.get(':nth-child(5) > .dropdown > .dropdown-menu > :nth-child(2) > .dropdown-item').click()

    // urutkan
    cy.get('#sortFilterDropdown').click()
    cy.contains('Nama Paket Wisata A-Z').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Nama Paket Wisata Z-A').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Terbaru').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Terlama').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Setelan Awal').click()
    cy.wait(1500)

    // biaya pajak
    cy.get('#tax_value').type('1')
    cy.get('.btn-success').click()
    cy.wait(1000)
    cy.get('.swal2-popup').should('contain','Berhasil')
    cy.wait(400)
    cy.get('.swal2-confirm').click()

    // icon mata
    cy.get(':nth-child(1) > .text-center > .list-unstyled > :nth-child(1) > a > .feather').click()
    cy.wait(2000)
    cy.get('#kembali').click()


})
})