const nama = "diwangga"
const alamat = "walahwe"
let i = 0

function getDetail(){
    i += 1 // artinaya i = i + 1 cuma disingkat saja
    console.log (`data 1 adalah ${nama}, data 2 adalah alamat saya ${alamat}`)
    console.log (`data telah diulangin sebanyak ${i} kali`)
}


let j = 0
let k = 0

// standard function
function getDetail1 (){
    j+=1
    if (j > 5) {
        console.log ('lebih dari 5x di klik');
    }
        else {
            console.log('jatah klik masih ada');
        }   
}

//arrow function (biasanya syntax lebih singkat)
const getDetail2 =() => {
    k += 1
    k > 5 ? console.log('lebih dari 5x klik bro') : console.log ('jatah klik masih ada')
}   // apakah i lebih dari 5? jika ya maka console.log lebih dari 5x klik
    // : (ini maksudnya else) maka console.log jatah klik masih ada

    const datas = {
        nama : "mplunk",
        usia : 19,
        perkerjaan : "clashers"
    }

    console.log(datas); // jika hanya ingin memanggil salah satu yang ada di dalam datas
                        // hanya buat seperti ini, console.log(datas.nama)