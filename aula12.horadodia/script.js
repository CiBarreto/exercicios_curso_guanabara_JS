function carregar() {
    var msg = document.getElementById('msg')
    var img = document.getElementById('imagem')
    var data = new Date()
    var hora = data.getHours()
    var minuto = data.getMinutes().toString().padStart(2, '0')
    msg.innerHTML = `Agora são ${hora}:${minuto} em Brasília`

    if (hora >= 0 && hora < 5 ) {
        img.src ='midia/fotonoite.png'
        document.body.style.background = "#040404e8";  
    } else if (hora >= 5 && hora < 12 ) {
        img.src ='midia/fotomanha.png'
        document.body.style.background = "#dcd950e2"; 
    } else if (hora >= 12 && hora < 18 ) {
        img.src ='midia/fototarde.png'
        document.body.style.background = "#dc5f2ef2"; 
    } else if (hora >= 12 && hora < 24 ) {
        img.src ='midia/fotonoite.png'
        document.body.style.background = "#040404d3";  
    }
}