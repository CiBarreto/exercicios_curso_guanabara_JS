function verificar() {
    let data = new Date()
    let ano = data.getFullYear()
    let fano = document.getElementById('txtano')
    let res = document.querySelector('div#res')
    if (fano.value.length == 0 || Number(fano.value) > ano) {
        window.alert('[ERRO] Ano inválido, verifique e tente novamente')
    } else {        
        var idade = ano - Number(fano.value)
        var fsex = document.getElementsByName('radsex')
        var genero = ''
        var artigo = ''
        var faixa = ''
        var anosing = idade <= 1 ? 'ano' : 'anos'
        var img = document.createElement('img')
        img.setAttribute('id', 'foto')        
         
        //faixa etária
        if (idade <12) {
            faixa = fsex[0].checked ? 'menino' : 'menina'
        }else if (idade <18){
            faixa = fsex[0].checked ? 'adolescente' : 'adolescente'
        }else if (idade <30){
            faixa = fsex[0].checked ? 'jovem' : 'jovem'
        }else if (idade <60){  
             faixa = fsex[0].checked ? 'adulto' : 'adulta'        
         }else {
             faixa = fsex[0].checked ? 'idoso' : 'idosa'
        } 
    }

        //Genero masculino + imagem
        if (fsex[0].checked) {
            genero = 'masculino'
            artigo = 'um'
            if (idade <12) {
                img.setAttribute('src', 'midia/criancamasc.png')
            }else if (idade <18){
                img.setAttribute('src', 'midia/adolecmas.png')
            }else if (idade <30){
                img.setAttribute('src', 'midia/jovemmasc.png')
            }else if (idade <60){  
                img.setAttribute('src', 'midia/adultomasc.png')              
            }else {
                img.setAttribute('src', 'midia/idosomasc.png') 
            }
        } else {
        //Genero feminino + imagem
            genero = 'feminimo'
            artigo = 'uma'
            
            if (idade <12) {
                img.setAttribute('src', 'midia/criancafem.png')
            }else if (idade <18){
                img.setAttribute('src', 'midia/adolecfem.png')
            }else if (idade <30){
                img.setAttribute('src', 'midia/jovemfem.png')
            }else if (idade <60){  
                img.setAttribute('src', 'midia/adultafem.png')              
            }else {
                img.setAttribute('src', 'midia/idosafem.png') 
            }
        }
       
        res.innerHTML = `Detectamos ${artigo} ${faixa} de ${idade} ${anosing} de idade.`
                
        res.appendChild(img)
    }

