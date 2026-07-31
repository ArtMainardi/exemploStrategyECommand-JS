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


// === INTEGRAÇÃO COM A TELA ===

const minhaFaca = new Faca("Caçadora de Dragões", 100, new MaterialBarato());

function atualizarFaca() {
    const nomeInput = document.getElementById("nomeFaca").value;
    const precoInput = parseFloat(document.getElementById("precoBase").value) || 0;

    minhaFaca.nome = nomeInput || "Sem nome";
    minhaFaca.precoBase = precoInput;

    document.getElementById("displayNome").innerText = minhaFaca.nome;
    document.getElementById("displayPreco").innerText = `R$ ${minhaFaca.obterPrecoFinal().toFixed(2)}`;
}

function selecionarEstrategia(tipo) {
    const btnBarato = document.getElementById("btnBarato");
    const btnCaro = document.getElementById("btnCaro");
    const inspectorClassName = document.getElementById("inspectorClassName");
    const codeBlock = document.getElementById("codeBlock");

    if (tipo === 'barato') {
        minhaFaca.setMaterial(new MaterialBarato());
        
        btnBarato.classList.add("active");
        btnCaro.classList.remove("active");

        // Atualiza a visualização do código da classe selecionada
        inspectorClassName.innerText = "MaterialBarato";
        codeBlock.innerHTML = `class MaterialBarato extends Material {
    // Mesma assinatura da interface Material
    calcularValor(precoBase) { 
        return precoBase * 1.5; <span class="highlight">// Multiplicador 1.5x</span>
    }
}`;
    } else {
        minhaFaca.setMaterial(new MaterialCaro());
        
        btnCaro.classList.add("active");
        btnBarato.classList.remove("active");

        // Atualiza a visualização do código da classe selecionada
        inspectorClassName.innerText = "MaterialCaro";
        codeBlock.innerHTML = `class MaterialCaro extends Material {
    // Mesma assinatura da interface Material
    calcularValor(precoBase) { 
        return precoBase * 2.5; <span class="highlight">// Multiplicador 2.5x</span>
    }
}`;
    }

    atualizarFaca();
}

function voltar() {
    window.location.href = "../index.html";
}

// Inicialização
atualizarFaca();