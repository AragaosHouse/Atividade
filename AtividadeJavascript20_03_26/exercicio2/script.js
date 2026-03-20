function contarPares(vetor) {
    let par = 0;
    for (let i = 0; i < vetor.length; i++) {
        if (vetor[i] % 2 === 0) {
            par++;
        }
    }
    return par;
}
let numeros = [2, 3, 4, 7, 10];
console.log(contarPares(numeros));