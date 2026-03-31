document.getElementById('btnAviso1').addEventListener('click', function() {
    let aviso1 = document.getElementsByClassName("aviso1")[0].textContent;
    document.getElementById("inputAviso1").value = aviso1;
});

document.getElementById('btnAviso2').addEventListener('click', function() {
    let aviso2 = document.getElementsByClassName("aviso2")[0].textContent;
    document.getElementById("inputAviso2").value = aviso2;
});