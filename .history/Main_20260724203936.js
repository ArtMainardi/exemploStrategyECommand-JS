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

    let ultimoComando = null

    class comandoLigar {

      execute(){ 
        meuCarro.ligar() 
      }
        
      undo(){
        meuCarro.desligar() 
      }
    }

    class comandoDesligar{
   
        execute() {
            meuCarro.desligar() 
        }
            
        undo() {
            meuCarro.ligar()
        }
    }


    let meuCarro = new Carro("Fusca")
    let escolha = 0
    let cmdLigar = new comandoLigar()
    let cmdDesligar = new comandoDesligar()
    
    while(escolha != 4){
        escolha = prompt("1-Ligar\n2-Desligar\n3-Undo\n4-Sair")

        if(escolha == 1){
            comandoLigar.execute()
            ultimoComando = comandoLigar

        }else if(escolha == 2){
            comandoDesligar.execute()
            ultimoComando = comandoDesligar

        }else if(escolha == 3){
            if (ultimoComando) {
                ultimoComando.undo()
                ultimoComando = null
            }
        }
    }
}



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
