Cypress.on('uncaught:exception', (err, runnable) => {
    // Agar error 'year' atau 'F is not defined' tidak membuat test gagal
    return false;
  });
describe('paket wisata', () => {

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

    // masuk ke menu paket wisata
    cy.wait(1000)
    cy.get(':nth-child(6) > .nav-link').click()
    cy.wait(1000)

    // tambah
    cy.get('.row > .ms-auto > .btn').click()
    cy.get('#package_name').type('travael to malang')
    cy.wait(400)
    cy.get('#typeDropdown').click()
    cy.wait(400)
    cy.contains('Reguler Trip').click()
    cy.get('#trip_duration').type('2 day')
    cy.get('#categoryDropdown').click()
    cy.contains('Open Trip').click()
    cy.get(':nth-child(12) > .custom-multi-select > .multi-select-wrapper').click()
    cy.contains('jeep').click()
    cy.get('.container.mb-3 > .custom-multi-select > .multi-select-wrapper').click()
    cy.contains('Free Jacket').click()
    cy.get('[name="prices[0][min_pax]"]').type('2')
    cy.get('[name="prices[0][max_pax]"]').type('4')
    cy.get('[name="prices[0][price_child_low_season]"]').type('8')
    cy.get('[name="prices[0][price_adult_low_season]"]').type ('10')
    cy.get('[name="prices[0][price_child_high_season]"]').type('10')
    cy.get('[name="prices[0][price_adult_high_season]"]').type('15')
    // tambah harga
    cy.get('#hargaPackageButtonWrapper > .btn').click()
    cy.wait(1000)
    cy.get('[name="prices[1][min_pax]"]').type('2')
    cy.get('[name="prices[1][max_pax]"]').type('4')
    cy.get('[name="prices[1][price_child_low_season]"]').type('7')
    cy.get('[name="prices[1][price_adult_low_season]"]').type('9')
    cy.get('[name="prices[1][price_child_high_season]"]').type('13')
    cy.get('[name="prices[1][price_adult_high_season]"]').type('18')

    cy.get('#additionalDropdown').click()
    cy.wait(1000)
    cy.get('.additional-item-row > .col-lg-8 > .dropdown > .dropdown-menu > :nth-child(2) > .dropdown-item').click()
    cy.get('.additional-item-row > .col-lg-4 > .form-control').type('7')
    cy.get('.opsi-itinerary > .col-lg-4 > .form-control').type('Paralayang Batu')
    cy.get('.col-lg-8 > .form-control').type('Bojonegoro - Malang')
    cy.get('.drop-pickup > :nth-child(1) > .form-control').type('paralayang batu')
    cy.get('.drop-pickup > :nth-child(2) > .form-control').type('Bojonegoro')
    cy.get('.detail-itinerary > .col-lg-4 > .form-control').type('paralayang batu')
    cy.get('#destinationDropdown').click()
    cy.contains('Alun Alun Malang').click()
   
    // Isi CKEditor 5 destinasi perjalanan
    cy.window().then((win) => {
      const ckEditorInstance = win.document
        .querySelector('.detail-itinerary > .col-lg-12 > .ck-editor > .ck-editor__main > .ck-restricted-editing_mode_standard')
        ?.ckeditorInstance;

      if (ckEditorInstance) {
        ckEditorInstance.setData('<p>Perjalanan dimulai dari Bojonegoro menuju Alun-Alun Malang dengan estimasi waktu tempuh sekitar 5–6 jam menggunakan kendaraan pribadi atau bus. Setibanya di Malang, wisatawan dapat menikmati suasana Alun-Alun yang teduh dengan taman hijau, air mancur, serta berbagai kuliner khas Malang di sekitar area. Perjalanan ini cocok untuk liburan santai sekaligus menikmati keindahan kota Malang.</p>');
      } else {
        throw new Error('CKEditor instance not found');
      }
    });

    // Isi CKEditor 5 deskripsi paket wisata
    cy.window().then((win) => {
      const ckEditorInstance = win.document
        .querySelector('.col-lg-12.mb-3 > .ck-editor > .ck-editor__main > .ck-restricted-editing_mode_standard')
        ?.ckeditorInstance;

      if (ckEditorInstance) {
        ckEditorInstance.setData('<p>berwisata ke alun alun malang dan paralayang batu</p>');
      } else {
        throw new Error('CKEditor instance not found');
      }
    });

    cy.get('input[type=file]').eq(3)
    .selectFile('cypress/fixtures/alun alun malang.jpeg', { force: true })
    cy.get('input[type=file]').eq(2)
    .selectFile('cypress/fixtures/alun alun malang.jpeg', { force: true })
    cy.get('#submitButton').click()
    cy.wait(1000)
    cy.get('.swal2-popup').should('contain','Berhasil!')
    cy.wait(400)
    cy.get('.swal2-confirm').click()

    // edit
    cy.wait(2000)
    cy.get(':nth-child(1) > :nth-child(9) > .list-unstyled > :nth-child(2) > a > .feather').click()
    cy.get('#typeDropdown').click()
    cy.wait(400)
    cy.contains('Limited Trip').click()
    cy.get('#daterange').click()
    cy.get('.flatpickr-calendar .flatpickr-day').contains('1').click()
    cy.get('.flatpickr-calendar .flatpickr-day').contains('10').click()
    cy.get('.opsi-itinerary > .col-lg-4 > .form-control').clear().type('paralayang batu')
    cy.get('#submitButton').click()
    cy.wait(1000)
    cy.get('.swal2-popup').should('contain','Berhasil!')
    cy.wait(400)
    cy.get('.swal2-confirm').click()

    // icon mata
    cy.get(':nth-child(1) > :nth-child(9) > .list-unstyled > :nth-child(1) > a > .feather').click()
    cy.wait(1500)
    cy.get('#kembali').click()

    // search
    cy.get('#searchName').type('travel to malang')
    cy.wait(1500)
    cy.get('#searchName').clear()

    // pilih jenis
    cy.get('#PackageTypeFiltersDropdown').click()
    cy.contains('Limited').click()
    cy.wait(1500)
    cy.get('#PackageTypeFiltersDropdown').click()
    cy.contains('Regular').click()
    cy.wait(1500)
    cy.get('#PackageTypeFiltersDropdown').click()
    cy.get(':nth-child(2) > .dropdown > .dropdown-menu > :nth-child(3) > .dropdown-item').click()

    // pilih destinasi
    cy.get('#destinationFilterDropdown').click()
    cy.contains('Alun Alun Malang').click()
    cy.wait(1500)
    cy.get('#destinationFilterDropdown').click()
    cy.contains('Gunung Arjuna').click()
    cy.wait(1500)
    cy.get('#destinationFilterDropdown').click()
    cy.get(':nth-child(3) > .dropdown > .dropdown-menu > :nth-child(3) > .dropdown-item').click()

    // rentang Harga
    cy.get('#priceFilterDropdown').click()
    cy.wait(400)
    cy.contains('USD 0 – USD 100').click()
    cy.wait(1500)
    cy.get('#priceFilterDropdown').click()
    cy.contains('USD 101 – USD 500').click()
    cy.wait(1500)
    cy.get('#priceFilterDropdown').click()
    cy.contains('USD 501 – USD 1.000').click()
    cy.wait(1500)
    cy.get('#priceFilterDropdown').click()
    cy.contains('USD 1.000 - USD 10.000').click()
    cy.wait(1500)
    cy.get('#priceFilterDropdown').click()
    cy.contains('>= USD 10.000').click()
    cy.wait(1500)
    cy.get('#priceFilterDropdown').click()
    cy.get(':nth-child(4) > .dropdown > .dropdown-menu > :nth-child(2) > .dropdown-item').click()

    // urutkan
    cy.get('#sortFilterDropdown').click()
    cy.contains('Nama A-Z').click()
    cy.wait(1500)
    cy.get('#sortFilterDropdown').click()
    cy.contains('Nama Z-A').click()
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
    cy.get(':nth-child(1) > :nth-child(9) > .list-unstyled > :nth-child(3) > a > .feather').click()
    cy.get('.swal2-popup').should('contain', 'Apakah Anda yakin')
    cy.wait(400)
    cy.get('.swal2-confirm').click()
    cy.get('.swal2-popup').should('contain', 'Terhapus!')
    cy.get('.swal2-confirm').click()

    
    
    
    

  

  })
})
