const nama = "Diwangga Santa"; // const itu merupakan sesuatu untuk membuat variabel 
// tetapi elemen di dalamnya tak bisa di ubah
let usia = 34 ; // sama dengna const tapi bedanya elemennya bisa berubah

//console.log (`nama saya adalah ${nama} dan usia saya ${usia} tahun`);

const biodata = document.getElementById('biodata'); // mengambil id dari html tadi 

function GenerateUsia () {  // fuction untuk membuat sebuah instruksi kepada sistem
    let generasi;
 if (usia > 0 && usia < 10)  { // fungsi if else
    generasi = ' generasi anak - anak'
 }
    else if (usia > 9 && usia < 15 ){
        generasi = 'generasi semi anak anak'
    }
        else if (usia > 14 && usia < 22) {
            genarasi = ('generasi remaja')
        }
            else if (usia > 21 && usia <= 35){
                generasi = ('generasi dewasa')
            }
                else {
                    generasi = ('generasi yang sudah ber-umur, jaga kesehatanmu')
                };

    return biodata.innerHTML = generasi ; // untuk memasukkan hal yang ada di js ke html 
    // gunakan inneerHTML jika salah tanya GPT

}
GenerateUsia();
