# language: id
Fitur: Checkout - Informasi Pembeli

  @TC-009 @negative
  Skenario: Melanjutkan checkout dengan formulir data pembeli kosong
    Diketahui pengguna sudah login dengan akun "valid"
    Dan produk "Sauce Labs Onesie" sudah ada di keranjang
    Dan pengguna membuka halaman keranjang
    Ketika pengguna menekan tombol Checkout
    Dan pengguna melanjutkan checkout dengan first name "", last name "", dan postal code ""
    Maka pengguna tetap berada di halaman informasi checkout
    Dan muncul pesan error checkout "First Name is required"

  @TC-010 @positive
  Skenario: Melanjutkan checkout dengan formulir data pembeli terisi
    Diketahui pengguna sudah login dengan akun "valid"
    Dan produk "Sauce Labs Onesie" sudah ada di keranjang
    Dan pengguna membuka halaman keranjang
    Ketika pengguna menekan tombol Checkout
    Dan pengguna melanjutkan checkout dengan first name "Miftah", last name "Fiqri", dan postal code "12345"
    Maka pengguna diarahkan ke halaman overview checkout
    Ketika pengguna menekan tombol Finish
    Maka pengguna diarahkan ke halaman checkout complete
