 describe('Login Page', () => {

    Cypress.on('uncaught:exception', (err, runnable) => {
        if (
            err.message.includes('fs is not defined') ||
            err.message.includes('Identifier \'year\' has already been declared')
          ) {
            return false
          }
        })

it('should login with valid credentials', () => {
    cy.visit('http://localhost/tugas_besar/public/login')

  //  // register
  //   cy.get('.ms-auto > :nth-child(2) > .nav-link').click()
  //   cy.get('#name').type('Dimas')
  //   cy.get('#email').type('Dimas@gmail.com', {delay: 50}) 
  //   cy.get('#password').type('password123')
  //   cy.get('#password-confirm').type('password123')
  //   cy.get('.btn').click()

    // login
    cy.wait(1000)
    cy.get('#email').type('satpol@gmail.com', {delay: 50}) 
    cy.get('#password').type('password')
    cy.get('button[type="submit"]').click()


    // // masuk menu kategori
    // cy.get('#masterDropdown').click()
    // cy.contains('Tambah Kategori').click()
    // cy.get('.align-items-center > .btn').click()
    // cy.get('.border').type('makanan')
    // cy.get('.bg-blue-500').click()
    // cy.get(':nth-child(2) > .text-center > .btn-warning').click()
    // cy.get('.border').clear().type('snack')
    // cy.get('.bg-blue-500').click()
    // cy.get(':nth-child(3) > .text-center > .ms-2 > .btn').click()
    // cy.get('.form-control').type('snack')
    // cy.get('form.mb-3 > .btn').click()

    // // masuk menu supplier
    // cy.get('#masterDropdown').click()
    // cy.contains('Tambah Supplier').click()
    // cy.get('.justify-content-between > .btn').click()
    // cy.get('#nama').type('Dimas')
    // cy.get('#alamat').type('Bojonegoro')
    // cy.get('#kode_pos').type('62185')
    // cy.get('.btn-primary').click()
    // cy.get(':nth-child(3) > .text-center > .btn-warning').click()
    // cy.get('#nama').clear().type(' wahyu')
    // cy.get('.btn-success').click()
    // cy.get(':nth-child(4) > .text-center > .ms-2 > .btn').click()
    // cy.get('.form-control').type('elda s')
    // cy.get('form.mb-3 > .btn').click()
    // cy.get('.form-control').clear().type('Bojonegoro')
    // cy.get('form.mb-3 > .btn').click()
    // cy.get('.form-control').clear().type('6318')
    // cy.get('form.mb-3 > .btn').click()

    // // masuk tambah pembeli
    // cy.get('#masterDropdown').click()
    // cy.contains('Tambah pembeli').click()
    // cy.get('.justify-content-between > .btn').click()
    // cy.get(':nth-child(2) > .form-control').type('pratama')
    // cy.get('.form-select').select('L')
    // cy.get(':nth-child(4) > .form-control').type('Sukosewu')
    // cy.get(':nth-child(5) > .form-control').type('085')
    // cy.get('.btn-primary').click()
    // cy.get(':nth-child(3) > .text-center > .btn-warning').click()
    // cy.get('#nama').clear().type('pratama dimas')
    // cy.get('#jenis_kelamin').select('P')
    // cy.get('#alamat').clear().type(' Bojonegoro')
    // cy.get('#no_hp').clear().type('75729')
    // cy.get('.btn-success').click()
    // cy.get(':nth-child(4) > .text-center > .ms-2 > .btn').click()
    // cy.get('.form-control').type('Dimas')
    // cy.get('form.mb-3 > .btn').click()
    // cy.get('.form-control').clear().type('balen')
    // cy.get('form.mb-3 > .btn').click()
    // cy.get('.form-control').clear().type('75729')
    // cy.get('form.mb-3 > .btn').click()

    // // masuk tambah barang 
    // cy.get('#masterDropdown').click()
    // cy.contains('Tambah Barang').click()
    // cy.get('.justify-content-between > .btn').click()
    // cy.get('#nama').type('beng-beng')
    // cy.get('input[name="gambar"]').selectFile('cypress/fixtures/beng-beng.png');
    // cy.get('#kategori_id').select('snack')
    // cy.get('#harga').type('5000')
    // cy.get('.btn-primary').click()
    // cy.get(':nth-child(2) > .text-center > .btn-warning').click()
    // cy.get('#nama').clear().type('nasi goreng')
    // cy.get('input[name="gambar"]').selectFile('cypress/fixtures/nasi goreng.jpg');
    // cy.get(':nth-child(5) > .form-control').select('makanan')
    // cy.get('#harga').clear().type('10000')
    // cy.get('.btn-success').click()
    // cy.get(':nth-child(3) > .text-center > .ms-2 > .btn').click()
    // cy.get('.form-control').type('beng-beng')
    // cy.get('form.mb-3 > .btn').click()
    // cy.get('.form-control').clear().type('15000')
    // cy.get('form.mb-3 > .btn').click()

    // // tambah pembelian
    // cy.get(':nth-child(2) > .nav-link').click()
    // cy.get('.justify-content-between > .btn').click()
    // cy.get(':nth-child(2) > .form-control').select('nasi goreng')
    // cy.get(':nth-child(3) > .form-control').select('Dimas')
    // cy.get(':nth-child(4) > .form-control').type('2')
    // const today = new Date().toISOString().slice(0, 10);
    // cy.get(':nth-child(5) > .form-control')
    // .invoke('val', today)
    // .trigger('change')
    // cy.get('.btn-primary').click()
    // cy.get(':nth-child(1) > :nth-child(7) > .ms-1 > .btn').click()
    // cy.get('.form-control').type('nasi goreng')
    // cy.get('form.mb-3 > .btn').click()
    // cy.get('.form-control').clear().type('rusdi')
    // cy.get('form.mb-3 > .btn').click()
    // cy.get('.form-control').clear().type('10')
    // cy.get('form.mb-3 > .btn').click()
    // cy.get('.form-control').clear().type('2025-07-22')
    // cy.get('form.mb-3 > .btn').click()
    // cy.get('.form-control').clear().type('Done')
    // cy.get('form.mb-3 > .btn').click()
    // cy.get('.form-control').clear().type('Pending')
    // cy.get('form.mb-3 > .btn').click()

    // // logout
    // cy.get('#navbarDropdown').click()
    // cy.get('form > .dropdown-item').click()
    



   }) 
})