class calculo {
    constructor(pagamento, tempo, troco){
        this.pagamento = pagamento
        this.tempo = tempo
        this.troco = troco
    }
}

function mostrarInfo(){
    pagamento = Number(document.getElementById('pagamento').value)
    if (pagamento < 1){tempo = 0}
        else if(pagamento < 1.75){tempo = 30}
        else if(pagamento < 3){tempo = 60}
        else tempo = 120
    if (pagamento <= 1 || pagamento == 1.75 || pagamento == 3){troco = 0}
        else if(pagamento < 1.75){troco = pagamento - 1}
        else if(pagamento < 3){troco = pagamento - 1.75}
        else troco = pagamento - 3
    const novoCalculo = new calculo (pagamento, tempo, troco)
    if (pagamento >= 1)
    {document.getElementById('respostaTempo').textContent = (`Você pode usar o estacionamento por ${novoCalculo.tempo} minutos.`)}
    else document.getElementById('respostaTempo').textContent = ('Valor insuficiente.')
    if (troco != 0)
    {document.getElementById('respostaTroco').textContent = (`Seu troco é de R$${novoCalculo.troco}.`)}
    else document.getElementById('respostaTroco').textContent = null
}