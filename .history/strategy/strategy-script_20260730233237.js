// Interface:
class Material{
    calcularValor(precoBase){
        return precoBase;
    }
}
// Classes filhas:
class MaterialCaro extends Material{
    calcularValor(precoBase) { 
        return precoBase * 2.5
    }
}
class MaterialBarato extends Material{
    calcularValor(precoBase) {
        return precoBase * 1.5; 
    }
}
// Classe principal:
class Faca {
    constructor(nome, precoBase, Material){
        this.nome = nome
        this.precoBase = precoBase
        this.material = Material
    }
    setMaterial(novaEstrategia){ 
        this.material = novaEstrategia
    }
    obterPrecoFinal(){ 
        return this.material.calcularValor(this.precoBase);
    }
}


// === LÓGICA DE INTERAÇÃO COM A TELA (FRONT) ===

// Instância global inicial
const minhaFaca = new Faca("Caçadora de Dragões", 100, new MaterialBarato());

function atualizarFaca() {
    // 1. Atualiza os dados do objeto a partir dos inputs
    const nomeInput = document.getElementById("nomeFaca").value;
    const precoInput = parseFloat(document.getElementById("precoBase").value) || 0;

    minhaFaca.nome = nomeInput || "Sem nome";
    minhaFaca.precoBase = precoInput;

    // 2. Atualiza a interface
    document.getElementById("displayNome").innerText = minhaFaca.nome;
    document.getElementById("displayPreco").innerText = `R$ ${minhaFaca.obterPrecoFinal().toFixed(2)}`;
}

function selecionarEstrategia(tipo) {
    const btnBarato = document.getElementById("btnBarato");
    const btnCaro = document.getElementById("btnCaro");
    const displayEstrategia = document.getElementById("displayEstrategia");
    const codeClass = document.getElementById("codeClass");

    if (tipo === 'barato') {
        // Injeção da estratégia em tempo de execução
        minhaFaca.setMaterial(new MaterialBarato());
        
        // Atualizações visuais de estado
        btnBarato.classList.add("active");
        btnCaro.classList.remove("active");
        displayEstrategia.innerText = "MaterialBarato";
        codeClass.innerText = "MaterialBarato";
    } else {
        // Injeção da estratégia em tempo de execução
        minhaFaca.setMaterial(new MaterialCaro());
        
        // Atualizações visuais de estado
        btnCaro.classList.add("active");
        btnBarato.classList.remove("active");
        displayEstrategia.innerText = "MaterialCaro";
        codeClass.innerText = "MaterialCaro";
    }

    // Recalcula o preço final com a nova estratégia
    atualizarFaca();
}

function voltar() {
    window.location.href = "index.html";
}

// Inicializa a tela com os valores padrão
atualizarFaca();