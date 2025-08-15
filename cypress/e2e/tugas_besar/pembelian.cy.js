
it('should login and access kategori page', () => {
    cy.visit('http://localhost/tugas_besar/public/pembelian')

    cy.wait(1000)
    cy.get('#email').type('satpol@gmail.com', {delay: 50}) 
    cy.get('#password').type('password')
    cy.get('button[type="submit"]').click()

    // tambah pembelian
    cy.get(':nth-child(2) > .nav-link').click()
    cy.get('.justify-content-between > .btn').click()
    cy.get(':nth-child(2) > .form-control').select('nasi goreng')
    cy.get(':nth-child(3) > .form-control').select('Dimas')
    cy.get(':nth-child(4) > .form-control').type('2')
    const today = new Date().toISOString().slice(0, 10);
    cy.get(':nth-child(5) > .form-control')
    .invoke('val', today)
    .trigger('change')
    cy.get('.btn-primary').click()
    cy.get(':nth-child(1) > :nth-child(7) > .ms-1 > .btn').click()
    cy.get('.form-control').type('nasi goreng')
    cy.get('form.mb-3 > .btn').click()
    cy.get('.form-control').clear().type('rusdi')
    cy.get('form.mb-3 > .btn').click()
    cy.get('.form-control').clear().type('10')
    cy.get('form.mb-3 > .btn').click()
    cy.get('.form-control').clear().type('2025-07-22')
    cy.get('form.mb-3 > .btn').click()
    cy.get('.form-control').clear().type('Done')
    cy.get('form.mb-3 > .btn').click()
    cy.get('.form-control').clear().type('Pending')
    cy.get('form.mb-3 > .btn').click()
})