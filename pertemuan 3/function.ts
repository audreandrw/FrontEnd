//function ada 3:
//1.function declaration
//2.function expression
//3.arrow function

//type tittle a, b
//number yang ke 2 harus mengeluarkan sebuat nilai berupa number
function plus(a: number, b: number): number{
    return a+b;
}
//kalo ada tanda kurungnya function akan jalan
//kalo gada kurungnya berati function itu sendiri
//contoh const tempatFungsi=plus;
//console.log(tempatFungsi(10,10)

const tempatFungsi=plus;
console.log(plus(10,10))
//menerima parameter harus array
//map:method bawaan milik array

//string yang pertama dalam array harus berupa array
//string yang kedua didslsm arry hsrud berupa string
function cekKeranjang(daftar: string[]):string[]{
    const keranjang = daftar.map(item => item)//klo parameter nya 1 gak dipake kurung gapapa, tapi kalo 2 wajib
    return keranjang //keranjang berupa array
}
console.log(cekKeranjang(['baju','celana','sepatu']))

//function arrow dan function expression yang ada dodalam variabel
//function declaration
const fn = function() {
    console.log('ini Function expression')
}
fn() 

//Arrow Function, 
const arrowFn = () => console.log('Arrow Function');

