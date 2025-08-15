it('should login and access kategori page', () => {
    cy.visit('http://localhost/tugas_besar/public/barang')

    cy.wait(1000)
    cy.get('#email').type('satpol@gmail.com', {delay: 50}) 
    cy.get('#password').type('password')
    cy.get('button[type="submit"]').click()


// masuk tambah barang 
cy.get('#masterDropdown').click()
cy.contains('Tambah Barang').click()
cy.get('.justify-content-between > .btn').click()
cy.get('#nama').type('beng-beng')
cy.get('input[name="gambar"]').selectFile('cypress/fixtures/beng-beng.png');
cy.get('#kategori_id').select('snack')
cy.get('#harga').type('5000')
cy.get('.btn-primary').click()
cy.get(':nth-child(2) > .text-center > .btn-warning').click()
cy.get('#nama').clear().type('nasi goreng')
cy.get('input[name="gambar"]').selectFile('cypress/fixtures/nasi goreng.jpg');
cy.get(':nth-child(5) > .form-control').select('makanan')
cy.get('#harga').clear().type('10000')
cy.get('.btn-success').click()
cy.get(':nth-child(3) > .text-center > .ms-2 > .btn').click()
cy.get('.form-control').type('beng-beng')
cy.get('form.mb-3 > .btn').click()
cy.get('.form-control').clear().type('15000')
cy.get('form.mb-3 > .btn').click()
})