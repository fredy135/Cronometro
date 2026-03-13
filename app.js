let inicio = 0;
let intervalo = null;
let corriendo = false;

let tiempos = [];
let contador = 1;

function iniciar(){

if(!corriendo){

inicio = Date.now();

intervalo = setInterval(actualizar,100);

corriendo = true;

}

}

function detener(){

clearInterval(intervalo);
corriendo = false;

}

function reiniciar(){

clearInterval(intervalo);

inicio = 0;
corriendo = false;

document.getElementById("display").innerText = "00:00:00";

tiempos = [];
contador = 1;

document.getElementById("tabla").innerHTML = "";

}

function actualizar(){

let tiempo = Date.now() - inicio;

let segundos = Math.floor(tiempo/1000)%60;
let minutos = Math.floor(tiempo/60000)%60;
let horas = Math.floor(tiempo/3600000);

document.getElementById("display").innerText =
formato(horas)+":"+formato(minutos)+":"+formato(segundos);

}

function formato(num){

return num < 10 ? "0"+num : num;

}

function capturar(){

if(!corriendo) return;

let tiempo = Date.now() - inicio;

tiempos.push(tiempo);

let diferencia = tiempo - tiempos[0];

let tabla = document.getElementById("tabla");

let fila = tabla.insertRow();

fila.insertCell(0).innerText = contador;
fila.insertCell(1).innerText = (tiempo/1000).toFixed(2) + " s";
fila.insertCell(2).innerText = (diferencia/1000).toFixed(2) + " s";

contador++;

}

