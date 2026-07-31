
function rodarStrategy() {

    class MaterialCaro {

        calcularValor(precoBase) { 

            return precoBase * 3.5

         }
    }

    class MaterialBarato {
        calcularValor(precoBase) {

            return precoBase; 
      }
    }

    class Faca {
        constructor(nome, precoBase) {
            this.nome = nome
            this.precoBase = precoBase
            this.estrategiaMaterial = null
        }

        setEstrategia(novaEstrategia) { 
            this.estrategiaMaterial = novaEstrategia
         }

        obterPrecoFinal() { 
            return this.estrategiaMaterial.calcularValor(this.precoBase)
         }
    }

    let minhaFaca = new Faca("Faca qualquer", 50)
    let tipoFaca = prompt("1-Material Caro\n2-Material Barato")
    if(tipoFaca == 1){
    minhaFaca.setEstrategia(new MaterialCaro())
    }else{
        minhaFaca.setEstrategia(new MaterialBarato())
    }
    
    alert("Strategy - Preço da faca:"+ "R$" + minhaFaca.obterPrecoFinal())
}




function rodarCommand(){
    class Carro {

        constructor(modelo) {
            this.modelo = modelo
            this.ligado = false
        }

        ligar() {
            if (!this.ligado) {
                this.ligado = true
                alert("O " +  this.modelo + " foi ligado!")
            } else {
                alert("O " +  this.modelo + " já está ligado")
            }
        }

        desligar() {

            if (this.ligado) {
                this.ligado = false;
                alert("O " + this.modelo+ " foi desligado.")
            } else {
                alert("O " + this.modelo + " já está desligado")
            }
        }
    }


    class comandoLigar {

     constructor(carro){
       this.carro = carro 
     }
      execute(){ 
        this.carro.ligar() 
      }
        
      undo(){
        this.carro.desligar() 
      }
    }

    class comandoDesligar{
        constructor(carro){
            this.carro = carro
        }
        execute() {
            this.carro.desligar() 
        }
            
        undo() {
            this.carro.ligar()
        }
    }


    let meuCarro = new Carro("Fusca")
    let escolha = 0
    let cmdLigar = new comandoLigar(meuCarro)
    let cmdDesligar = new comandoDesligar(meuCarro)
    historicoComandos = []

    while(escolha != 5){
        escolha = prompt("1-Ligar\n2-Desligar\n3-Undo\n4-Mostrar histórico\n5-Sair")

        if(escolha == 1){
            cmdLigar.execute()
            historicoComandos.push(cmdLigar)

        }else if(escolha == 2){
           cmdDesligar.execute()
           historicoComandos.push(cmdDesligar)

        }else if(escolha == 3){
            if(historicoComandos.length > 0){
                comandoDesfazer = historicoComandos.pop()
                comandoDesfazer.undo()
            }else{
                alert("Histórico vazio!")
            }
        }else if(escolha == 4){
            let historicoMostrar = []
            for(let contador = 0;contador < historicoComandos.length;contador++){
                if(historicoComandos[contador] == cmdLigar){
                    historicoMostrar += "Ligado"
                }else{
                    historicoMostrar += "Desligado"
                }
            }
            prompt("\n" +historicoMostrar)
        }
    }
}


// Menu

    while (true){
    let escolha = prompt("\n1-Strategy\n2-Command")

    if (escolha === "1") {
        rodarStrategy()
    } else if (escolha === "2") {
        rodarCommand()
    } else {
        alert("Opção inválida!")
    }
}
