document.addEventListener('DOMContentLoaded', function() {

    // --- MENÜ SCROLL EFEKTİ ---
    window.addEventListener('scroll', function() {
        // ID ile menüyü seçtik
        var menu = document.getElementById('anaMenu');

        // Sayfa 50px'den fazla aşağı kaydırıldıysa
        if (window.scrollY > 50) {
            // CSS'te yazdığımız 'menu-aktif' sınıfını ekle (Siyah yap, daralt)
            menu.classList.add('menu-aktif');
        } else {
            // Sınıfı kaldır (Şeffaf haline dönsün)
            menu.classList.remove('menu-aktif');
        }
    });

    // --- FORM İŞLEMLERİ ---
    var formum = document.getElementById('randevuFormu');

    formum.addEventListener('submit', function(olay) {
        olay.preventDefault(); // Sayfa yenilenmesin

        var isim = document.getElementById('isimInput').value;
        var hizmet = document.getElementById('hizmetSelect').value;
        var tarih = document.getElementById('tarihInput').value;

        if (hizmet == "Secilmedi") {
            alert("Lütfen bir hizmet türü seçiniz!");
        } else {
            // Template Literal kullanımı (`` tırnakları) daha modern bir yazım şeklidir
            alert(`Sayın ${isim},\n${tarih} tarihinde ${hizmet} işlemi için randevunuz oluşturuldu.`);
            
            formum.reset(); // Formu temizle
        }
    });

});