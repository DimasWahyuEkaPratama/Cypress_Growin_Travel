it('should login and access kategori page', () => {
    cy.visit('http://localhost/tugas_besar/public/kategori')

    cy.wait(1000)
    cy.get('#email').type('satpol@gmail.com', {delay: 50}) 
    cy.get('#password').type('password')
    cy.get('button[type="submit"]').click()

    // masuk menu kategori
    cy.get('#masterDropdown').click()
    cy.contains('Tambah Kategori').click()
    cy.get('.align-items-center > .btn').click()
    cy.get('.border').type('makanan')
    cy.get('.bg-blue-500').click()
    cy.get(':nth-child(2) > .text-center > .btn-warning').click()
    cy.get('.border').clear().type('snack')
    cy.get('.bg-blue-500').click()
    cy.get(':nth-child(3) > .text-center > .ms-2 > .btn').click()
    cy.get('.form-control').type('snack')
    cy.get('form.mb-3 > .btn').click()

})