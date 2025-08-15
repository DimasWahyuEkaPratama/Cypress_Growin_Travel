Cypress.on('uncaught:exception', () => false);

describe('Kebijakan', () => {
  it('should login with valid credentials and add policy', () => {
    cy.visit('https://growintravel.com/login', { timeout: 120000 });

    cy.wait(1000);
    cy.get('#login-form > :nth-child(1) > input')
      .type('admin123@gmail.com', { delay: 10 });
    cy.get('#login-password')
      .type('Admin@123', { delay: 10 });
    cy.get('#login-btn').click();

    cy.get('.swal2-popup').should('contain', 'Login Successful');
    cy.wait(400);
    cy.get('.swal2-confirm').click();

    // masuk ke menu kebijakan
    cy.get(':nth-child(20) > .nav-link').click();
    cy.wait(1500);

    // tambah data
    cy.get('.btn').click();
    cy.get('#policy_title').type('Privasi Pengguna');

    // Isi CKEditor 5 
    cy.window().then((win) => {
      const ckEditorInstance = win.document
        .querySelector('.ck-restricted-editing_mode_standard')
        ?.ckeditorInstance;

      if (ckEditorInstance) {
        ckEditorInstance.setData('<p>GrowinTravel berkomitmen untuk melindungi data pribadi setiap pengguna. Informasi yang dikumpulkan hanya digunakan untuk proses pemesanan perjalanan, layanan pelanggan, serta peningkatan kualitas layanan. Kami tidak akan membagikan data pribadi Anda kepada pihak ketiga tanpa persetujuan Anda. Seluruh informasi disimpan dengan sistem keamanan yang terjamin dan dilindungi melalui enkripsi. Anda berhak untuk mengajukan permintaan akses atau penghapusan data kapan saja melalui tim dukungan kami.</p>');
      } else {
        throw new Error('CKEditor instance not found');
      }
    });

    cy.get('#submitButton').click()
    cy.wait(1000)
    cy.get('.swal2-popup').should('contain','Berhasil!')
    cy.wait(400)
    cy.get('.swal2-confirm').click()

    // edit
    cy.get(':nth-child(1) > .text-center > .list-unstyled > :nth-child(2) > a > .feather').click()
    cy.get('#policy_title').clear()
    cy.get('#policy_title').type('Privasi Pengguna & Keamanan Informasi')
    cy.get('#submitButton').click()
    cy.wait(1000)
    cy.get('.swal2-popup').should('contain','Berhasil!')
    cy.wait(400)
    cy.get('.swal2-confirm').click()

    // icon mata
    cy.get(':nth-child(1) > .text-center > .list-unstyled > :nth-child(1) > a > .feather').click()
    cy.wait(2000)
    cy.get('#backButton').click()

    // search
    cy.get('#searchName').type('Privasi Pengguna & Keamanan Informasi')
    cy.wait(2000)
    cy.get('#searchName').clear()

    // urutkan
    cy.get('#sortFilterDropdown').click()
    cy.contains('Deskripsi A-Z').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Deskripsi Z-A').click()
    cy.wait(1500)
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


  });
});
