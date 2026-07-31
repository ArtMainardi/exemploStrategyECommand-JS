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