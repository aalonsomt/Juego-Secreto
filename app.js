let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

console.log(numeroSecreto);

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);

    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento('p',`¡Felicidades! Has acertado el número secreto en ${intentos} ${(intentos === 1)?'intento':'intentos'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        // El usuario no acertó
        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento ('p', 'El número secreto es menor'); 
        } else {
            asignarTextoElemento ('p', 'El número secreto es mayor');
        }   
        intentos++;
        limpiarCaja();
    }
    return;
}

function limpiarCaja () {
       document.querySelector('#valorUsuario').value = '';
}

function generarNumeroSecreto() {
     let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;

    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    // Si ya sorteamos todos los números 
    if (listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElemento('p','Se han agotado los números posibles');
    } else {
        //Si el número generado ya está en la lista
        if (listaNumerosSorteados.includes(numeroGenerado)) {
            return generarNumeroSecreto();
        } else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function condicionesIniciales() {
    asignarTextoElemento('h1','Juego del número secreto');
    asignarTextoElemento('p',`Indica un número entre 1 y ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos=1;
    console.log(numeroSecreto);      
} 

function reiniciarJuego() {
    // limpiar la caja 
    limpiarCaja();
    // Indica mensaje de intervalos de números
    // Generar el número aletorio
    // Inicializar el número de intentos
    condicionesIniciales();
    //Deshabiliar el botón de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled','true');

}     

condicionesIniciales();
