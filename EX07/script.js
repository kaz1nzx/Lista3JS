document.getElementById("btnContarCursos").addEventListener("click", function() {
    let cursos = document.getElementById("listaCursos").children.length;

    document.getElementById("resultado").value = cursos;
});