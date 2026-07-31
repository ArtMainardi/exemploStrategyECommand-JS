// Interface:
class Material{
    calcularValor(precoBase){
        return precoBase;
    }
}
// Classes filhas:
class MaterialCaro extends Material{
    calcularValor(precoBase) { 
        return precoBase * 3.5
    }
}
class MaterialBarato extends Material{
    calcularValor(precoBase) {
        return precoBase; 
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

// === MAIN ===
// Define dados:
let nome = prompt("Digite o nome da sua faca: ");
let valor = parseFloat(prompt("Digite preço da faca: "));
// Cria objeto:
let minhaFaca = new Faca(nome, valor);

// Define tipo de material:
let verify = false;
do{
    let material = parseInt(prompt(`Digite uma opção:
        1-Material Caro
        2-Material Barato
    `));
    switch(material){
        case 1:
            minhaFaca.setMaterial(new MaterialCaro());
            verify = true;
            break;
        case 2:
            minhaFaca.setMaterial(new MaterialBarato());
            verify = true;
            break;
        default:
            alert("ERRO: opção digitada inválida!");
    }
} while(!verify);

// Apresentação dos dados:
alert(`=== MINHA FACA ===
    Nome: ${minhaFaca.nome}
    Preço final: R$${minhaFaca.obterPrecoFinal()}
`);
console.log(`=== MINHA FACA ===
    Nome: ${minhaFaca.nome}
    Preço final: R$${minhaFaca.obterPrecoFinal()}
`);