Cypress.on('uncaught:exception', (err, runnable) => {
    // Agar error 'year' atau 'F is not defined' tidak membuat test gagal
    return false;
  });
describe('CRUD kupon', () => {

    Cypress.on('uncaught:exception', (err, runnable) => {
        if (
            err.message.includes('fs is not defined') ||
            err.message.includes('Identifier \'year\' has already been declared')
          ) {
            return false
          }
        })

it('should login with valid credentials', () => {
    cy.visit('https://growintravel.com/login', { timeout: 120000 });

    cy.wait(1000)
    cy.get('#login-form > :nth-child(1) > input').type('admin123@gmail.com', {delay: 10})
    cy.get('#login-password').type('Admin@123', {delay: 10})
    cy.get('#login-btn').click()
    cy.get('.swal2-popup').should('contain', 'Login Successful')
    cy.wait(400)
    cy.get('.swal2-confirm').click()

    // masuk ke menu kupon
    cy.get(':nth-child(13) > .nav-link').click()
    cy.get('.btn').click()
    cy.get('#coupon_name').type('diskon 50%')
    cy.wait(400)
    cy.get('#coupon_code').type('ABC123')
    cy.wait(400)
    cy.get('#coupon_quota').type('50')
    cy.wait(400)
   // tambah
    cy.get('#daterange').click()
    cy.get('.flatpickr-calendar .flatpickr-day').contains('1').click()
    cy.get('.flatpickr-calendar .flatpickr-day').contains('10').click() 
    cy.wait(400)
    cy.get('#discount_percent').type('50%')
    cy.wait(400)
    cy.get('input[type="file"]', { timeout: 10000 })
    .selectFile('cypress/fixtures/kupon diskon.jpeg', { force: true });
    cy.wait(400)
    cy.get('#submitButton').click()
    cy.get('.swal2-popup').should('contain', 'Berhasil!')
    cy.wait(400)
    cy.get('.swal2-confirm').click()

    // edit
    cy.wait(1000)
    cy.get(':nth-child(1) > :nth-child(8) > .list-unstyled > :nth-child(2) > a > .feather').click()
    cy.get('#coupon_name').clear().type('DISKON 50%')
    cy.wait(400)
    cy.get('#coupon_code').clear().type('767924')
    cy.wait(400)
    cy.get('#submitButton').click()
    cy.get('.swal2-popup').should('contain', 'Berhasil!')
    cy.wait(400)
    cy.get('.swal2-confirm').click()
    // search
    cy.get('#searchName').type('DISKON 50')
    cy.wait(2000)
    cy.get('#searchName').clear()
    cy.get('#couponStatusDropdown').click()
    cy.contains('Active').click()
    cy.wait(1500)
    cy.get('#couponStatusDropdown').click()
    cy.contains('Inactive').click()
    cy.wait(1500)
    cy.get('#couponStatusDropdown').click()
    cy.get(':nth-child(2) > .dropdown > .dropdown-menu > :nth-child(2) > .dropdown-item').click()
    cy.wait(1500)
    
    // pilih kategori
    cy.get('#couponTypeDropdown').click()
    cy.contains('Nominal').click()
    cy.wait(1500)
    cy.get('#couponTypeDropdown').click()
    cy.contains('Percentage').click()
    cy.wait(1500)
    cy.get('#couponTypeDropdown').click()
    cy.get(':nth-child(3) > .dropdown > .dropdown-menu > :nth-child(2) > .dropdown-item').click()
    cy.wait(1500)
    // urutkan
    cy.get('#sortFilterDropdown').click()
    cy.contains('Kode A-Z').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Kode Z-A').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Masa Berlaku Terbaru').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Masa Berlaku Terlama').click()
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
    cy.get('#sortFilterDropdown').click()
    cy.get(':nth-child(4) > .dropdown > .dropdown-menu > :nth-child(2) > .dropdown-item').click()
  // hapus
    cy.get(':nth-child(1) > :nth-child(8) > .list-unstyled > :nth-child(3) > a > .feather').click()
    cy.get('.swal2-confirm').click()
    cy.get('.swal2-popup').should('contain', 'Terhapus')
    cy.wait(400)
    cy.get('.swal2-confirm').click()
    


})
})