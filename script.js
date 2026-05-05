document.getElementById("botao").onclick = function() {
    this.style.backgroundColor = "yellow";
    console.log("botão clicado!");
};

document.getElementById("campoTexto").onkeyup = function(evento) {
    console.log("Tecla digitada: " + evento.key);
    this.value = this.value.toUpperCase();
};

document.getElementById("meuForm").onsubmit = function(event) {
    event.preventDefault();
    console.log("Formulário validado.");
    alert("Formulário enviado!");
};

document.getElementById("campoTexto").onchange = function() {
    this.style.border = "2px solid green";

    let bloco = document.createElement("div");
        bloco.setAttribute("class", "caixa");
        
        bloco.innerHTML = `Formulário enviado!`  

};