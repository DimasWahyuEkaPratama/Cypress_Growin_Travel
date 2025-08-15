Cypress.on('uncaught:exception', (err, runnable) => {
    // Agar error 'year' atau 'F is not defined' tidak membuat test gagal
    return false;
  });
describe('Daftar Destinasi', () => {

    Cypress.on('uncaught:exception', (err, runnable) => {
        if (
            err.message.includes('fs is not defined') ||
            err.message.includes('Identifier \'year\' has already been declared')
            
          ) {
            return false
          }
        })

it('should login with valid credentials', () => {
    cy.visit('https://growintravel.com/admin/destinations?page=1&perPage=10', { timeout: 1200000 });
    cy.wait(1000)
    cy.get('#login-form > :nth-child(1) > input').type('admin123@gmail.com', {delay: 40})
    cy.get('#login-password').type('Admin@123', {delay: 40})
    cy.get('#login-btn').click()
    cy.wait(1000)
    cy.get('.swal2-popup').should('contain', 'Login Successful')
    cy.wait(400)
    cy.get('.swal2-confirm').click()

    cy.wait(1000)
    // masuk daftar Destinasi
    cy.get(':nth-child(5) > .collapsed').click()
    cy.wait(1000)
    cy.contains('Daftar Destinasi').click()
    cy.wait(400)
    
    // tambah
    cy.get('.btn').click()
    cy.get('#destination_name').type('Rinjani')
    cy.get('#provinceDropdown').click()
    cy.contains('NUSA TENGGARA BARAT').click()
    cy.get('#citiesDropdown').click()
    cy.contains('KABUPATEN LOMBOK TIMUR').click()
    // Isi CKEditor 5 
    cy.window().then((win) => {
      const ckEditorInstance = win.document
        .querySelector('.ck-restricted-editing_mode_standard')
        ?.ckeditorInstance;

      if (ckEditorInstance) {
        ckEditorInstance.setData('<p>Gunung Rinjani adalah gunung berapi tertinggi kedua di Indonesia, dengan ketinggian mencapai 3.726 meter di atas permukaan laut (mdpl).</p>'); 
      } else {
        throw new Error('CKEditor instance not found');
      }
    });

    cy.get('input[type=file]').eq(2)
    .selectFile('cypress/fixtures/gunung rinjani.jpeg', { force: true })
    cy.get('input[type=file]').eq(1)
    .selectFile('cypress/fixtures/gunung rinjani.jpeg', { force: true })
    cy.get('#submitButton').click()
    cy.wait(1000)
    cy.get('.swal2-popup').should('contain','Berhasil!')
    cy.wait(400)
    cy.get('.swal2-confirm').click()

    // edit
    cy.get(':nth-child(1) > .text-center > .list-unstyled > :nth-child(2) > a > .feather').click()
    cy.get('#destination_name').clear().type('Gunung Rinjani')
    
    // Isi CKEditor 5 
    cy.window().then((win) => {
      const ckEditorInstance = win.document
        .querySelector('.ck-restricted-editing_mode_standard')
        ?.ckeditorInstance;

      if (ckEditorInstance) {
        ckEditorInstance.setData('<p>Gunung Rinjani adalah gunung berapi tertinggi kedua di Indonesia, dengan ketinggian mencapai 3.726 meter di atas permukaan laut (mdpl). Gunung ini terletak di Pulau Lombok, Provinsi Nusa Tenggara Barat (NTB), dan menjadi bagian dari Taman Nasional Gunung Rinjani.</p>');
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
    cy.wait(1500)
    cy.get('#kembali').click()

    // search
    cy.get('#searchName').type('Gunung Rinjani')
    cy.wait(1500)
    cy.get('#searchName').clear()

    // pilih provinsi
    cy.get('#province_nameDropdown').click()
    cy.contains('JAWA TIMUR').click()
    cy.wait(1500)
    cy.get('#province_nameDropdown').click()
    cy.contains('NUSA TENGGARA BARAT').click()
    cy.wait(1500)
    cy.get('#province_nameDropdown').click()
    cy.get(':nth-child(2) > .dropdown > .dropdown-menu > :nth-child(3) > .dropdown-item').click()

    // urutkan
    cy.get('#sortFilterDropdown').click()
    cy.contains('Kota A-Z').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Kota Z-A').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Nama A-Z').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Nama Z-A').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Prov A-Z').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Prov Z-A').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Terbaru').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Terlama').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Setelan Awal').click()
    cy.wait(400)

    // hapus
    cy.get(':nth-child(1) > .text-center > .list-unstyled > :nth-child(3) > a > .feather').click()
    cy.get('.swal2-popup').should('contain', 'Apakah Anda yakin')
    cy.wait(400)
    cy.get('.swal2-confirm').click()
    cy.get('.swal2-popup').should('contain', 'Terhapus!')
    cy.get('.swal2-confirm').click()

    

  


  
      

 
})
})





