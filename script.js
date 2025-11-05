const operation = document.getElementById('operation')
const result = document.getElementById('result')
const teclado = document.getElementById('teclado')
let contador = 0

teclado.addEventListener('click', (event) => {
    let element = event.target

    if (element.className == 'bot') {
        operation.textContent += String(element.textContent)
    }
    if (element.classList.contains('sum') || element.classList.contains('res') || element.classList.contains('mult') || element.classList.contains('div') || element.classList.contains('exp')) {
        operation.textContent += String(element.textContent)
        contador += 1
    }
    if (element.classList.contains('equal')) {
        result.textContent = calculate()
        contador = 1
    }
    if (contador > 1) {
        contador = 1
        operation.textContent = operation.textContent.slice(0, -1)
        operation.textContent = calculate() + element.textContent
    }
    if (element.classList.contains('del')) {
        let sust = operation.textContent.slice(0, -1)
        operation.textContent = sust
        result.textContent = ''
        contador = 0
    }
    if (element.classList.contains('ac')) {
        operation.textContent = ''
        result.textContent = ''
        contador = 0
    }
    if (element.classList.contains('ans')) {
        operation.textContent = result.textContent
    }
})

function sumar(a, b) {
    return a + b
}
function restar(a, b) {
    return a - b
}
function multiplicar(a, b) {
    return a * b
}
function dividir(a, b) {
    return a / b
}

function exponencial(a, b) {
    return a*Math.pow(10, b)
}

function calculate() {
    let opp = String(operation.textContent)
    let sum = opp.includes('+')
    let res = opp.includes('-')
    let mult = opp.includes('x')
    let div = opp.includes('÷')
    let exp = opp.includes('e')
    console.log(exp)

    if (sum) {
        let operandos = opp.split('+')
        let a = Number(operandos[0])
        let b = Number(operandos[1])
        return sumar(a, b)
    }
    if (res) {
        let operandos = opp.split('-')
        let a = Number(operandos[0])
        let b = Number(operandos[1])
        return restar(a, b)
    }
    if (mult) {
        let operandos = opp.split('x')
        let a = Number(operandos[0])
        let b = Number(operandos[1])
        return multiplicar(a, b)
    }
    if (div) {
        let operandos = opp.split('÷')
        let a = Number(operandos[0])
        let b = Number(operandos[1])
        return dividir(a, b)
    }
    if (exp) {
        let operandos = opp.split('e')
        let a = Number(operandos[0])
        let b = Number(operandos[1])
        return exponencial(a, b)
    }
}