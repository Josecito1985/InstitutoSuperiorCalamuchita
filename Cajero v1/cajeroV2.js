// Simulador CAJERO AUTOMÁTICO 

let db_user = [
    {
        username: "carlos25",
        password: "1dos3",
        saldo: 100000
    },
    {
        username: "benja24",
        password: "2uno3",
        saldo: 100000
    },
    {
        username: "jose26",
        password: "3uno2",
        saldo: 100000
    }
]

const textoMenu = `
Seleccione una opción para operar:

1- Consulta de saldo
2- Depósito
3- Extracción
4- Salir
`

function login() {
    let username = prompt("Ingrese su usuario:")
    let password = prompt("Ingrese su contraseña:")

    let usuario = db_user.find(u => u.username === username && u.password === password)

    if (usuario) {
        alert("✅ Bienvenido/a " + usuario.username)
        return usuario
    } else {
        alert("❌ Usuario o contraseña incorrectos")
        return undefined
    }
}

function consultarSaldo(usuario) {
    alert("💰 " + usuario.username + ", su saldo disponible es: $" + usuario.saldo)
}

function deposito(usuario, monto) {
    if (isNaN(monto) || monto <= 0) {
        alert("❌ Ingrese un monto válido")
        return
    }
    usuario.saldo += monto
    alert("✅ Depósito exitoso. Nuevo saldo de " + usuario.username + ": $" + usuario.saldo)
}

function extraccion(usuario, monto) {
    if (isNaN(monto) || monto <= 0) {
        alert("❌ Ingrese un monto válido")
        return
    }
    if (monto > usuario.saldo) {
        alert("❌ Fondos insuficientes. Su saldo actual es $" + usuario.saldo)
        return
    }
    usuario.saldo -= monto
    alert("✅ Extracción exitosa. " + usuario.username + " retiró $" + monto + " | Saldo restante: $" + usuario.saldo)
}

// Ejecución
let usuarioLogueado = login()

if (usuarioLogueado) {
    let continuarOperando = true
    while (continuarOperando) {

        let opcionSeleccionada = parseInt(prompt(textoMenu))
        switch (opcionSeleccionada) {
            case 1:
                consultarSaldo(usuarioLogueado)
                break;
            case 2:
                let montoDeposito = parseFloat(prompt("Ingrese el monto a depositar:"))
                deposito(usuarioLogueado, montoDeposito)
                break;
            case 3:
                let montoExtraccion = parseFloat(prompt("Ingrese el monto a retirar:"))
                extraccion(usuarioLogueado, montoExtraccion)
                break;
            case 4:
                alert("👋 Gracias por operar con nosotros, " + usuarioLogueado.username)
                continuarOperando = false
                break;
            default:
                alert("❌ Opción no válida, intente de nuevo")
                break;
        }
    }
}
