const datas = {
        nama : "mplunk",
        usia : 19,
        perkerjaan : "clashers"
    }

    console.table(datas); // jika hanya ingin memanggil salah satu yang ada di dalam datas
                        // hanya buat seperti ini, console.log(datas.nama)
        
    function getDetail() {
        console.log (`detail datanya dalah ; ${datas}`) // ini tidak akan bisa terpanggil datas nya
        // harus buat mappin dulu, jika panggil satu element saja bisa kelihatan misal ${datas.nama}
    }

const mahasiswa = [{
        nama : "mplunk",
        usia : 19,
        perkerjaan : "clashers"
    },

    {
        nama : "kamu anjay",
        usia : 199,
        pekerjaan : "dreamer"
    }

]
    console.table(mahasiswa); // jika hanya ingin memanggil salah satu yang ada di dalam datas
                        // hanya buat seperti ini, console.log(datas.nama)
        
    function getDetail1() {
       mahasiswa.map (function (result, i){ //buat mapping untuk memunculkan data
        console.table (result) // console table untuk memunculkan data dalam table
       })
    }
    // cara kedua untuk memunculkan data
    // mahasiswa.foreach (result => {
    //    console.log (result)
    // })

    // class dalam js
    class hewan {
        warna
        keahlian
        constructor (nama) { //setiap varibel baru yang diberi label new hewan harus diberi parameter nama 
            this.nama = nama
        }

        set newColor (color) { // seting parameter color agar warna bisa disimpan
            this.warna = color
        }

        set newSkill (skill) {
            this.keahlian = skill
        }

        get detail () {
            return `hai saya adalah ${this.nama}, saya berwarna ${this.warna} dan saya bisa ${this.keahlian}`;
        }
    }

    const kucing = new hewan ('jajang');
    kucing.newColor = "HITTAM" // hitam sebagai parameter dari color
    kucing.newSkill = "terbang"

    function kucheng() {
        console.log (kucing.detail);
    }