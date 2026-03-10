let qtdPar = 0;
let qtdImpar = 0

for(i = 1; i <= 50; i++){
    if(i % 2 === 0){
       qtdPar++  
    }else{
        qtdImpar++
    }
}

console.log(qtdPar)
console.log(qtdImpar)