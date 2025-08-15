Cypress.on('uncaught:exception', (err, runnable) => {
    // Agar error 'year' atau 'F is not defined' tidak membuat test gagal
    return false;
  });
describe('Carousel', () => {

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
    // masuk ke menu carousel
    cy.get(':nth-child(17) > .nav-link').click()
    cy.wait(1500)

    // tambah
    cy.get('.btn').click()
    cy.get('#carousel_title').type('Mountain')
    cy.get('#carousel_subtitle').type('Arjuna Mountain')
    // Isi CKEditor 5 
    cy.window().then((win) => {
        const ckEditorInstance = win.document
          .querySelector('.ck-restricted-editing_mode_standard')
          ?.ckeditorInstance;
  
        if (ckEditorInstance) {
          ckEditorInstance.setData('<p>Mount Arjuno is a good hiking place in East Java, Indonesia.</p>');
        } else {
          throw new Error('CKEditor instance not found');
        }
      });
    cy.get('input[type=file]').eq(1)
    .selectFile('cypress/fixtures/gunung arjuna.jpeg', { force: true })
    cy.get('#submitButton').click()
    cy.wait(1000)
    cy.get('.swal2-popup').should('contain','Berhasil!')
    cy.wait(400)
    cy.get('.swal2-confirm').click()

    // edit
    cy.get(':nth-child(1) > .text-center > .list-unstyled > :nth-child(2) > a > .feather').click()
    cy.get('#carousel_subtitle').clear().type('Conquer the Trails of Mount Arjuno')
    cy.wait(400)
   
    // Isi CKEditor 5 
    cy.window().then((win) => {
        const ckEditorInstance = win.document
          .querySelector('.ck-restricted-editing_mode_standard')
          ?.ckeditorInstance;
  
        if (ckEditorInstance) {
          ckEditorInstance.setData('<p>Mount Arjuno is a beautiful hiking destination in East Java, Indonesia, offering breathtaking views, lush forests, and challenging trails for adventure seekers.</p>');
        } else {
          throw new Error('CKEditor instance not found');
        }
      });
      cy.get('#submitButton').click()
      cy.wait(1000)
      cy.get('.swal2-popup').should('contain','Berhasil!')
      cy.wait(400)
      cy.get('.swal2-confirm').click()

    // icon mata
    cy.get(':nth-child(1) > .text-center > .list-unstyled > :nth-child(1) > a > .feather').click()
    cy.wait(2000)
    cy.get('[style="display: flex; justify-content: space-between; align-items: center; width: 100%; margin-bottom: 0px; min-height: 32px;"] > button').click()

    // search
    cy.get('#searchName').type('mountain')
    cy.wait(1500)
    cy.get('#searchName').clear()

    // urutkan
    cy.get('#sortFilterDropdown').click()
    cy.contains('Terbaru').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Terlama').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Setelan Awal').click()

    // hapus
    cy.get(':nth-child(1) > .text-center > .list-unstyled > :nth-child(3) > a > .feather').click()
    cy.get('.swal2-popup').should('contain', 'Apakah Anda yakin')
    cy.wait(400)
    cy.get('.swal2-confirm').click()
    cy.get('.swal2-popup').should('contain', 'Terhapus!')
    cy.get('.swal2-confirm').click()



})
})