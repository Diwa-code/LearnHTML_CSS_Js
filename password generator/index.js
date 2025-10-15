let passwordLength = document.getElementById("passwordLength");
let password = document.getElementById("password");
let saveButton = document.getElementById("saveButton")

function generatePassword (len) { // len adalah panjang angka password yang di input oleh user
    const lowerAlphabet = "abcdefghijklmnopqrstuvwxyz"
    const upperAlphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    const numeric = "0123456789"
    const symbol = "!@#$%^&*()_+=-{}[];':?./.,<`~"

    const data = lowerAlphabet + upperAlphabet + numeric + symbol
    let generator = '';
    for (let index = 0; index < len; index++) {
        generator += data [~~(Math.random() * data.length)]; // mengambil satu data acak 
        // dari kumpulan banyak data yang ada, setelah mengambil satu data kemudian di looping lagi ke index ++
        // genarator += itu setiap didapat index random maka akan ditambahkan ke nilai let generator = '' sampai 
        // sepanjang dari lennya misall len 4 maka dicari sampai 4 kali
    }
    return generator;
}

function getPassword () {
    const newPassword = generatePassword(passwordLength.value);
    password.value = newPassword
    setTimeout(()=>{

    
    alert('password has been generated')
}, 500)
}

function savePassword() {
    document.title = password.value
    saveButton.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(`password saya: ${document.title}`))
    saveButton.setAttribute('download', 'MyPasswordGeneratorLOG.txt')
  }