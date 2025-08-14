    //ejercicio 1 para salir de la seriedad

/* const edadInput = prompt("Por favor, ingresa tu edad:");

if (isNaN(edadInput) || edadInput === "" || edadInput.includes(".") || parseInt(edadInput) < 0) {
    console.log("¡Estás loco! No vas a conducir en tu vida. Te pedí una edad real.");
} 
else {
    const edad = parseInt(edadInput);
    
    if (edad >= 1 && edad <= 5) {
        console.log("¿Tus padres deben estar locos?");
    } 
    else if (edad >= 6 && edad <= 10) {
        console.log("No molestes.");
    } 
    else if (edad >= 11 && edad <= 17) {
        console.log("Seguí participando.");
    } 
    else if (edad >= 18 && edad <= 64) {
        console.log("Felicidades, estás en la edad de una persona responsable para poder manejar.");
    } 
    else if (edad >= 65) {
        console.log("Estás muy viejo, andá a un geriátrico.");
    } 
    else if (edad === 0) {
        console.log("¿Acabas de nacer y ya quieres conducir?");
    }
} */

    //ejercicio 2

/* const notaInput = prompt("Ingresa una nota (número del 0 al 10):"); 

if (isNaN(notaInput) || notaInput === "" || notaInput.includes(".") || notaInput.includes(",")) {
    alert("Introduce un número válido");
} else {
    const nota = parseInt(notaInput);
    
    if (nota >= 0 && nota <= 10) {
        // Evaluar los rangos de notas
        if (nota >= 0 && nota <= 2) {
            alert("Muy deficiente");
        } else if (nota >= 3 && nota <= 4) {
            alert("Insuficiente");
        } else if (nota >= 5 && nota <= 6) {
            alert("Suficiente");
        } else if (nota === 7) {
            alert("Bien");
        } else if (nota >= 8 && nota <= 9) {
            alert("Notable");
        } else if (nota === 10) {
            alert("Sobresaliente");
        }
    } else {
        alert("Número erróneo");
    }
}  */

    //Ejercicio 3


/* let todasLasPalabras = "";

while (true) {
    let palabra = prompt("Ingresa una palabra");

    if (palabra === null || palabra === "") {
        break;
    }
    if (todasLasPalabras !== "") {
        todasLasPalabras += "-";
    }
    todasLasPalabras += palabra;
    let continuar = confirm("¿Quieres ingresar otra palabra?");
    if (!continuar) {
        break;
    }
}

document.write("<h1>Palabras ingresadas:</h1>");
document.write(`<p>${todasLasPalabras}</p>`); */

    //ejercicio 4


/* const sumarNumeros = () => {
    let sumaTotal = 0;

    while (true) {
        let entrada = prompt("Ingresa un número (o cancela para terminar):");
        if (entrada === null) {
            break;
        }
        let numero = Number(entrada);
        if (isNaN(numero) || entrada.trim() === "") {
            alert("Debes ingresar un número válido.");
            continue;
        }
        sumaTotal += numero;
    }

    document.write("<h1>Suma total:</h1>");
    document.write(`<p>${sumaTotal}</p>`);
}
sumarNumeros(); */



    //ejercicio 5 



/* const calcularDni = () => {
    const letras = 'TRWAGMYFPDXBNJZSQVHLCKE';

    while (true) {
        let dni = +prompt('Introduce tu número de DNI (8 dígitos) o cancela para salir:');
        // Salir si el usuario cancela o no es número
        if (isNaN(dni)) {
            alert('¡Hasta pronto!');
            return;
        }
        // Validación del número
        if (!Number.isInteger(dni) || dni < 0 || dni > 99999999) {
            alert('Error: Introduce un número entero entre 0 y 99.999.999');
            continue;
        }
        // Calcular y mostrar resultado
        let letra = letras[dni % 23];
        alert(`Para el DNI ${dni} la letra es: ${letra}`);
    }
}

calcularDni(); */   

//ejercicio 6
// mostrar una piramide del 1 al 30 , por ej 1 22 333


/* let numero = 1;

while (numero <= 30) {
    let fila = "";
    for (let i = 1; i <= numero; i++) {
        fila += numero;
    }
    document.write(`<p>${fila}</p>`);
    numero++;
} */

//ejercicio7



/* let numero = 30;

while (numero >= 1) { 
    let fila = "";
    for (let i = 1; i <= numero; i++) {
        fila += numero;
    }
    document.write(`<p>${fila}</p>`);
    numero--;
} */


    //ejercicio 8


/* let maximo = +prompt("Ingresa un numero para tu piramide (Máximo 50)");
let numero = 1;

    if (isNaN(maximo) || maximo < 1 || maximo > 50) {
    alert("Número inválido");
    
    }
    while (numero <= maximo) {
    let fila = "";
    for (let i = 1; i <= numero; i++) {
        fila += i; 
    }
    document.write(`<p>${fila}</p>`);
    numero++;
    } */

    //ejercicio 9

/* for(let i=1; i<=500; i++)
{
if(i % 4 === 0)
{
    document.write(`<p>${i} es múltiplo de 4</p>`);
}
else if(i % 9 === 0)
{
    document.write(`<p>${i} es múltiplo de 9</p>`);
}
if(i % 5 === 0)
{
    document.write(`<p>${i} es múltiplo de 5</p>`);
    document.write(`<p>----------------------------------------</p>`);
}else{
    document.write(`<p>${i}</p>`);
}
} */

    


    //ejercicio 10
 

/* const filas = parseInt(prompt("Introduce el número de filas:"));
const columnas = parseInt(prompt("Introduce el número de columnas:"));
const total = filas * columnas;

document.write("<table border='1'>");

let contador = total;
for (let i = 0; i < filas; i++) {
    document.write("<tr>");
    for (let j = 0; j < columnas; j++) {
        document.write(`<td>${contador--}</td>`);
    }
    document.write("</tr>");
}

document.write("</table>"); */

//ejercicio 11



/* const nombres = [];
const edades = [];

// Pedir datos (3 nombres y edades)
for (let i = 0; i < 3; i++) {
    nombres[i] = prompt(`Introduce el nombre #${i + 1}:`);
    edades[i] = +prompt(`Introduce la edad de ${nombres[i]}:`);
}

// Encontrar la edad máxima con Math.max()
const edadMayor = Math.max(...edades); // Usamos spread operator (...) para pasar el array

// Buscar el índice de la edad mayor (para saber el nombre)
const indiceMayor = edades.indexOf(edadMayor);

// Mostrar resultado
document.write(`La persona mayor es ${nombres[indiceMayor]} con ${edadMayor} años.`); */


//ejercicio 12

/* const numeroAleatorio = Math.floor(Math.random() * 99) + 1;
console.log("Número aleatorio entre 1 y 99:", numeroAleatorio); */

//math. random genera un numero decimal entre 0 y 1, al multiplicarlo por 99 escala el rango a .99 luego math.floor lo redondea hacia abajo para obtener un entero entre 0 y 98, y al sumarle 1 conseguimos un rango entre 1 y 99.

//ejercicio 13

/* let texto = prompt("Ingresa un texto:");
let textoMayuscula = texto.toUpperCase();
document.write(`Texto en mayúscula: ${textoMayuscula}`); */

//ejercicio 14

/* let texto = prompt("Ingresa un texto:");
let textoEntreGuiones = texto.split("").join("-");
document.write(`Texto entre guiones: ${textoEntreGuiones}`); */

//ejercicio 15

/* let texto = prompt("Ingresa un texto:");
let textoContarVocales = (texto.match(/[aeiou]/gi) || []).length;
document.write(`Número de vocales: ${textoContarVocales}`); */

//ejercicio 16 

/* let texto = prompt("Ingresa un texto:");
let textoAlReves = texto.split("").reverse().join("");
document.write(`Texto al revés: ${textoAlReves}`); */

//ejercicio 17  

/* let texto = prompt("Ingresa un texto:");
let textoPrimeraVocal = texto.match(/[aeiou]/i);
document.write(`Primera vocal encontrada: ${textoPrimeraVocal}`); */
