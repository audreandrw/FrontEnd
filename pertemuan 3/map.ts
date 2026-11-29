//map

const daftarNilai: number[] = [90, 80, 50];
const cekNilai =  daftarNilai.map((nilai) => `Nilai:${nilai}`);
console.log(cekNilai)

//filter
interface Karyawan{
    nama: string,
    divisi: string,
    berangkat: boolean
}

const karyawan: Karyawan[] = [
    {nama: 'dika', divisi: 'kreatif', berangkat: true},
    {nama: 'samsul', divisi: 'finance', berangkat: false},
    {nama: 'raja', divisi: 'it', berangkat: true}
]
//hasil outputan nanti yang akan keluar yaitu hanya yang ber keterangan 'true'
const cekAbsen = karyawan.filter((item) => item.berangkat)
console.log(cekAbsen)

const karyawan1: Karyawan = {nama: 'sumbul', divisi: 'HR', berangkat: true}
const karyawan2: Karyawan = {nama: 'dapit', divisi: 'it', berangkat: false}

function halamanAbsen({nama, berangkat}:Karyawan): string{
    return `nama: ${nama} | absen: ${berangkat}`
}

const simpanData: Karyawan[] = [karyawan1,karyawan2]
const prosesData = simpanData.map((k) => halamanAbsen(k))

