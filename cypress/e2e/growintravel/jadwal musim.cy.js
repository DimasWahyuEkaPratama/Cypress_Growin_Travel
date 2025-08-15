Cypress.on('uncaught:exception', (err, runnable) => {
    // Agar error 'year' atau 'F is not defined' tidak membuat test gagal
    return false;
  });
describe('jadwal musim', () => {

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

    cy.wait(2500)
    // masuk ke menu jadwal musim
    cy.get(':nth-child(9) > .collapsed').click()
    cy.wait(2500)
    cy.contains('Jadwal Musim').click()

    // tambah
    cy.get('.btn').click()
    cy.get('#season_description').type('Peak season')
    cy.get('#season_date_range').click()
    cy.get('.flatpickr-calendar .flatpickr-day').contains('1').click()
    cy.get('.flatpickr-calendar .flatpickr-day').contains('10').click()
    cy.wait(1000)
    cy.get('.d-flex > .btn').click()
    cy.wait(1000)
    cy.get('.swal2-popup').should('contain','Berhasil')
    cy.wait(400)
    cy.get('.swal2-confirm').click()

    // edit
    cy.get(':nth-child(1) > .text-center > .list-unstyled > :nth-child(2) > a > .feather').click()
    cy.wait(1000)
    cy.get('#season_description').clear().type('low season', {delay: 20})
    cy.wait(1000)
    cy.get('.d-flex > .btn').click()
    cy.wait(1000)
    cy.get('.swal2-popup').should('contain','Berhasil')
    cy.wait(400)
    cy.get('.swal2-confirm').click()

    // search
    cy.get('#searchName').type('low season')
    cy.wait(1500)
    cy.get('#searchName').clear()

    // ikon mata/lihat
    cy.get(':nth-child(1) > .text-center > .list-unstyled > :nth-child(1) > a > .feather').click()
    cy.wait(2000)
    cy.get('#closeSeasonModal').click()

    // hapus
    cy.get(':nth-child(1) > .text-center > .list-unstyled > :nth-child(3) > a > .feather').click()
    cy.get('.swal2-popup').should('contain', 'Apakah Anda yakin')
    cy.wait(400)
    cy.get('.swal2-confirm').click()
    cy.get('.swal2-popup').should('contain', 'Terhapus!')
    cy.get('.swal2-confirm').click()

    


    


})
})