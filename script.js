function login(){

    let usuario = document.getElementById("usuario").value
    let senha = document.getElementById("senha").value
    
    if(usuario == "dani" && senha =="uema123"){
        alert("Login feito com sucesso")
        window.location.href ="bemvindo.html"
    } else {
        alert("Acesso NEGADO")
    }
    }