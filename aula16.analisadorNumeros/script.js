let num = document.querySelector('input#fnum')
let lista = document.querySelector('select#flista')
let res = document.querySelector('div#res')
let valores = []

function isNum(n) {
    if(Number(n) >= 1 && Number(n) <= 100) {        
        return true
    } else {
        return false
    }
}

function inLista(n, l) {
    if(l.indexOf(Number(n)) != -1) {
        return true
    } else { 
        return false
    }
}

function adicionar() {
    if(isNum(num.value) && !inLista(num.value, valores)) {
        valores.push(Number(num.value))
        let item = document.createElement('option')
        item.text = `Valor ${num.value} adicionado`
        lista.appendChild(item)        

    } else {
        window.alert('Valor inválido ou já encontrado na lista.') 
    }
    res.innerHTML = ''
    num.value = ''
    num.focus()
}

function finalizar() {
    if(valores.length == 0) {
        window.alert('Adicione valores antes de finalizar!')
    } else {
        let qntnum = valores.length   
        let maior = valores[0]
        let menor = valores[0]
        let soma = 0
        let media = 0

        for (let posicao in valores) {
            
            if (valores[posicao] < menor)
                menor = valores[posicao]

            if (valores[posicao] > maior)
                maior = valores[posicao]

            soma += valores[posicao]
            media = soma / qntnum
        }
        

        res.innerHTML = ''
        res.innerHTML += `<p> Ao todo, temos ${qntnum} números cadastrados na lista.</p>`
        res.innerHTML += `<p> O menor valor informado foi ${menor}.</p> `
        res.innerHTML += `<p> O maior valor informado foi ${maior}.</p>` 
        res.innerHTML += `<p> Somando todos os valores, temos ${soma}.</p> `
        res.innerHTML += `<p> A média dos valores digitados é ${media}.</p> `
    }    
}



