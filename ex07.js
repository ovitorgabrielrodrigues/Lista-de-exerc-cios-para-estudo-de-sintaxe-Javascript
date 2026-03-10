let usuario = prompt("Informe seu login")
let senha = prompt("Informe sua senha")

if(usuario === "admin" && senha === "1234"){
    console.log("Acesso liberado")
}else{
    console.log("Acesso negado!")
}

