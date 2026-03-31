document.getElementById("adicionarCurso").addEventListener("click", function() {

    let cursoDigitado = document.getElementById("NovoCurso").value;

    let novoItem = document.createElement("li");

    novoItem.textContent = cursoDigitado;

    document.getElementById("lista").appendChild(novoItem)


});