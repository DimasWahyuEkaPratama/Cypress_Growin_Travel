Cypress.on('uncaught:exception', (err, runnable) => {
    // Agar error 'year' atau 'F is not defined' tidak membuat test gagal
    return false;
  });
describe('Daftar Galeri', () => {

    Cypress.on('uncaught:exception', (err, runnable) => {
        if (
            err.message.includes('fs is not defined') ||
            err.message.includes('Identifier \'year\' has already been declared')
            
          ) {
            return false
          }
        })

it('should login with valid credentials', () => {
    cy.visit('https://growintravel.com/admin/galleries?page=1&perPage=10', { timeout: 1200000 });
    cy.wait(1000)
    cy.get('#login-form > :nth-child(1) > input').type('admin123@gmail.com', {delay: 40})
    cy.get('#login-password').type('Admin@123', {delay: 40})
    cy.get('#login-btn').click()
    cy.wait(1000)
    cy.get('.swal2-popup').should('contain', 'Login Successful')
    cy.wait(400)
    cy.get('.swal2-confirm').click()


    cy.wait(1000)  
    // masuk ke galeri
    cy.get(':nth-child(18) > .nav-link').click()
    cy.wait(1000)   
    // tambah
    cy.get('.ms-auto > .btn').click()
    cy.wait(1000)
    cy.get('#destinationDropdown').click()
    cy.contains('Gunung Rinjani').click()
    cy.get('#gallery_video').type('https://youtu.be/-7mUzfxzTjE?si=nYrp1apOVJsjYNLB')
    cy.get('input[type="file"]', { timeout: 10000 })
    .selectFile('cypress/fixtures/gunung rinjani.jpeg', { force: true });
    cy.get('#submitButton').click()
    cy.wait(1000)
    cy.get('.swal2-popup').should('contain','Berhasil')
    cy.wait(400)
    cy.get('.swal2-confirm').click()

    // edit
    cy.get('#dropdownMenuButtona0ec6ac4-0663-49c2-8808-347d95add76f').click()
    cy.get(':nth-child(1) > .card > .card-img-top > .dropdown > .dropdown-menu > :nth-child(1) > .dropdown-item').click()
    cy.get('#gallery_video').clear().type('https://youtu.be/379EEoRIbIs?si=WJHotcKH_sL81DGl', {delay: 40})
    cy.get('#submitButton').click()
    cy.get('.swal2-popup').should('contain', 'Berhasil!')
    cy.wait(700)
    cy.get('.swal2-confirm').click()

    // search
    cy.get('#searchName').type('Gunung Rinjani')
    cy.wait(1500)
    cy.get('#searchName').clear()

    // hapus
    cy.get('#dropdownMenuButtona0ec6ac4-0663-49c2-8808-347d95add76f').click()
    cy.get(':nth-child(1) > .card > .card-img-top > .dropdown > .dropdown-menu > :nth-child(2) > .dropdown-item').click()
    cy.get('.swal2-popup').should('contain', 'Apakah Anda yakin')
    cy.wait(400)
    cy.get('.swal2-confirm').click()
    cy.get('.swal2-popup').should('contain', 'Terhapus!')
    cy.get('.swal2-confirm').click()
  })
})