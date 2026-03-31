var itensLista = document.getElementsByTagName("li")

document.getElementById('primeiraDisciplina').addEventListener('click', function() {
    document.getElementById('inputPrimeiraDisciplina').value = itensLista[0].textContent;
});

document.getElementById('segundaDisciplina').addEventListener('click', function() {
    document.getElementById('inputSegundaDisciplina').value = itensLista[1].textContent;
});
document.getElementById('terceiraDisciplina').addEventListener('click', function() {
    document.getElementById('inputTerceiraDisciplina').value = itensLista[2].textContent;
});

document.getElementById('todasDisciplinas').addEventListener('click', function() {
    var todosItens = document.querySelectorAll('li');
    var texto = [];
    todosItens.forEach(function(item) {
        texto.push(item.textContent);
});

document.getElementById('inputTodasDisciplinas').value = texto.join(', ');
});