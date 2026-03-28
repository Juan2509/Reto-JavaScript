let nombres = [];
let notas = [];

function agregarAlumno() {
    let nombre = document.getElementById("nombre").value;
    let c1 = Number(document.getElementById("c1").value);
    let c2 = Number(document.getElementById("c2").value);
    let c3 = Number(document.getElementById("c3").value);

    let promedio = (c1 + c2 + c3) / 3;

    nombres.push(nombre);
    notas.push([c1, c2, c3]);

    console.log(nombre, c1, c2, c3, promedio);
    mostrarResultado();
}

function mostrarResultado() {

    let texto = "";
    let sumaC1 = 0;
    let sumaC2 = 0;
    let sumaC3 = 0;
    let sumaPromedios = 0;
    let aprobados = 0;
    let reprobados = 0;

    for (let i = 0; i < nombres.length; i++) {
        let nombre = nombres[i];
        let c1 = notas[i][0];
        let c2 = notas[i][1];
        let c3 = notas[i][2];

        let promedio = (c1+c2+c3)/3;

        texto += "Nombre: " + (i+1) + ": " + nombre + "<br>";
        texto += "C1: " + c1 + "<br>";
        texto += "C2: " + c2 + "<br>";
        texto += "C3: " + c3 + "<br>";
        texto += "Promedio: " + promedio.toFixed(2) + "<br><br>";
        texto += "<hr>";

        sumaC1 += c1;
        sumaC2 += c2;
        sumaC3 += c3;

        sumaPromedios += promedio;
        if (promedio >= 55) {
            aprobados++;
        } else {
            reprobados++;
        }
    }

    let cantidad = nombres.length;

    let promC1 = sumaC1 / cantidad;
    let promC2 = sumaC2 / cantidad;
    let promC3 = sumaC3 / cantidad;

    let promFinal = sumaPromedios / cantidad;

    document.getElementById("resultado").innerHTML = texto;

    texto += "<br><b>Promedio del curso C1:<b> " + promC1.toFixed(2) + "<br>";
    texto += "<br><b>Promedio del curso C2:<b> " + promC2.toFixed(2) + "<br>";
    texto += "<br><b>Promedio del curso C3:<b> " + promC3.toFixed(2) + "<br>";
    texto += "<br><b>Promedio final del curso:<b> " + promFinal.toFixed(2) + "<br><br>";

    texto += "<b>Aprobados:</b> " + aprobados + "<br>";
    texto += "<b>Reprobados:</b> " + reprobados + "<br>";

    document.getElementById("resultado").innerHTML = texto;
}