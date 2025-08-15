Cypress.on('uncaught:exception', (err, runnable) => {
    // Agar error 'year' atau 'F is not defined' tidak membuat test gagal
    return false;
  });
describe('Daftar FAQ', () => {

    Cypress.on('uncaught:exception', (err, runnable) => {
        if (
            err.message.includes('fs is not defined') ||
            err.message.includes('Identifier \'year\' has already been declared')
            
          ) {
            return false
          }
        })

it('should login with valid credentials', () => {
    cy.visit('https://growintravel.com/admin/packages?page=1&perPage=10', { timeout: 1200000 });
    cy.wait(1000)
    cy.get('#login-form > :nth-child(1) > input').type('admin123@gmail.com', {delay: 40})
    cy.get('#login-password').type('Admin@123', {delay: 40})
    cy.get('#login-btn').click()
    cy.wait(1000)
    cy.get('.swal2-popup').should('contain', 'Login Successful')
    cy.wait(400)
    cy.get('.swal2-confirm').click()

    // masuk ke FAQ
    cy.get(':nth-child(16) > .nav-link').click()
    // tambah
    cy.get('.btn').click()
    cy.get('#categoryDropdown').click()
    cy.wait(1000)
    cy.contains('General').click()
    cy.get('#faq_question').type('Where is Mount Arjuno located?')
    cy.get('#faq_answer').type('Mount Arjuno (also spelled Arjuna) is located in East Java, Indonesia, between Malang, Pasuruan, and Batu.')
    cy.get('#submitButton').click()
    cy.wait(1000)
    cy.get('.swal2-popup').should('contain','Berhasil')
    cy.wait(400)
    cy.get('.swal2-confirm').click()

    // edit
    cy.get(':nth-child(1) > .text-center > .list-unstyled > :nth-child(2) > a > .feather').click()
    cy.get('#faq_answer').clear().type('Mount Arjuno (also spelled Arjuna) is located in East Java, Indonesia, between Malang, Pasuruan, and Batu. It is part of the Arjuno-Welirang mountain complex and is one of the highest mountains in Java, with an elevation of about 3,339 meters (10,955 ft) above sea level.')
    cy.get('#submitButton').click()
    cy.wait(1000)
    cy.get('.swal2-popup').should('contain','Berhasil')
    cy.wait(400)
    cy.get('.swal2-confirm').click()

    // search
    cy.get('#searchName').type('Where is Mount Arjuno located?')
    cy.wait(1500)
    cy.get('#searchName').clear()
    // search piilih kategori
    cy.get('#faqCategoryFilterDropdown').click()
    cy.contains('General').click()
    cy.wait(1500)
    cy.get('#faqCategoryFilterDropdown').click()
    cy.contains('Package').click()
    cy.wait(1500)
    cy.get('#faqCategoryFilterDropdown').click()
    cy.get(':nth-child(2) > .dropdown > .dropdown-menu > :nth-child(2) > .dropdown-item').click()
    cy.wait(1500)
    // urutkan
    cy.get('#sortFilterDropdown').click()
    cy.contains('Jawaban A-Z').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Jawaban Z-A').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Kategori A-Z').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Kategori Z-A').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Pertanyaan A-Z').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Pertanyaan Z-A').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Terbaru').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Terlama').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.get(':nth-child(3) > .dropdown > .dropdown-menu > :nth-child(2) > .dropdown-item').click()

    // hapus
    cy.get(':nth-child(1) > .text-center > .list-unstyled > :nth-child(3) > a > .feather').click()
    cy.get('.swal2-popup').should('contain', 'Apakah Anda yakin')
    cy.wait(400)
    cy.get('.swal2-confirm').click()
    cy.get('.swal2-popup').should('contain', 'Terhapus!')
    cy.get('.swal2-confirm').click()


})
})