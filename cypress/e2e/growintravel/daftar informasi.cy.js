Cypress.on('uncaught:exception', (err, runnable) => {
    // Agar error 'year' atau 'F is not defined' tidak membuat test gagal
    return false;
  });
describe('Daftar infromasi', () => {

    Cypress.on('uncaught:exception', (err, runnable) => {
        if (
            err.message.includes('fs is not defined') ||
            err.message.includes('Identifier \'year\' has already been declared')
            
          ) {
            return false
          }
        })

it('should login with valid credentials', () => {
    cy.visit('https://growintravel.com/admin/informations?page=1&perPage=10', { timeout: 1200000 });
    cy.wait(1000)
    cy.get('#login-form > :nth-child(1) > input').type('admin123@gmail.com', {delay: 40})
    cy.get('#login-password').type('Admin@123', {delay: 40})
    cy.get('#login-btn').click()
    cy.wait(1000)
    cy.get('.swal2-popup').should('contain', 'Login Successful')
    cy.wait(400)
    cy.get('.swal2-confirm').click()
    cy.wait(1000)

    // masuk daftar informasi
    cy.get('#sidebarMenu > :nth-child(19)').click()
    cy.wait(1500)
    cy.contains('Daftar Informasi').click()

    // tambah
    cy.get('.row > .ms-auto > .btn').click()
    cy.get('#title').type('safety')
    cy.get('#TipeDropdown').click()
    cy.contains('Travel Hacks').click()
    cy.get('#writer').type('Dimas')
    cy.get('#references').type('website')
   // Isi CKEditor 5 dengan list Tips Safety
    cy.window().then((win) => {
    const ckEditorInstance = win.document
      .querySelector('.ck-restricted-editing_mode_standard')
      ?.ckeditorInstance;

    if (ckEditorInstance) {
      ckEditorInstance.setData(`
        <p>Jalan-jalan itu seru, tapi keselamatan tetap nomor satu. Supaya perjalanan aman dan nyaman, berikut 5 tips safety yang wajib kamu ingat:</p>
        <ul>
          <li>Simpan Dokumen Penting di Tempat Aman – Paspor, KTP, dan tiket sebaiknya dilindungi di pouch anti-air.</li>
          <li>Gunakan Tas Anti-Maling – Pilih tas dengan resleting tersembunyi untuk mencegah pencopetan.</li>
          <li>Hindari Memamerkan Barang Berharga – Perhiasan atau gadget mahal sebaiknya tidak terlalu mencolok.</li>
          <li>Catat Nomor Darurat – Simpan kontak polisi, ambulans, dan kedutaan di HP dan catatan tertulis.</li>
          <li>Waspada di Keramaian – Perhatikan sekitar, terutama di tempat wisata yang ramai.</li>
        </ul>
        <p>Dengan menjaga keamanan diri dan barang bawaan, liburanmu akan lebih tenang dan bebas khawatir. Selamat liburan dengan aman!</p>
        <p>#travelsafety #trip #liburan</p>
      `);
     } else {
       throw new Error('CKEditor instance not found');
     }
    });

    cy.get('input[type=file]').eq(2)
    .selectFile('cypress/fixtures/safety.jpeg', { force: true })
    cy.get('input[type=file]').eq(1)
    .selectFile('cypress/fixtures/safety.jpeg', { force: true })
    cy.get('#submitButton').click()
    cy.wait(1000)
    cy.get('.swal2-popup').should('contain','Berhasil!')
    cy.wait(400)
    cy.get('.swal2-confirm').click()

    // edit
    cy.get(':nth-child(1) > .text-center > .list-unstyled > :nth-child(2) > a > .feather').click()
    cy.get('#title').clear().type('Tips Safety')
    cy.get('#writer').type(' Wahyu Eka P')
    cy.get('#references').clear().type('Organisasi Pariwisata Dunia (UNWTO)')
    cy.get('#submitButton').click()
    cy.wait(1000)
    cy.get('.swal2-popup').should('contain','Berhasil!')
    cy.wait(400)
    cy.get('.swal2-confirm').click()

    // icon mata
    cy.get(':nth-child(1) > .text-center > .list-unstyled > :nth-child(1) > a > .feather').click()
    cy.wait(2000)
    cy.get('#kembali').click()

    // search
    cy.get('#searchName').type('Tips Safety')
    cy.wait(1500)
    cy.get('#searchName').clear()

    // filter pilih kategori
    cy.get('#typeFilterDropdown').click()
    cy.contains('Hiking Tips').click()
    cy.wait(1500)
    cy.get('#typeFilterDropdown').click()
    cy.contains('Travel Hacks').click()
    cy.wait(1500)
    cy.get('#typeFilterDropdown').click()
    cy.get(':nth-child(2) > .dropdown > .dropdown-menu > :nth-child(3) > .dropdown-item').click()
    
    // urutkan
    cy.get('#sortFilterDropdown').click()
    cy.contains('Judul A-Z').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Judul Z-A').click()
    cy.wait(1500)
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