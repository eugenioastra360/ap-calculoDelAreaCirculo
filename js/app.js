// Solicitar el diámetro
let diametro = prompt("Ingresa el diámetro del círculo:")

// convertir a número
diametro = Number(diametro)

// calcular el radio
let radio = diametro / 2

// calcular el area
let area = Math.PI * Math.pow(radio, 2)

// mostrar en consola del nav
console.log("El área del círculo es: " + area)

// alerta
window.alert("El área del círculo es: " + area)

// muestra en la página
document.getElementById("resultado").innerHTML = 
    "El área del círculo es: " + area