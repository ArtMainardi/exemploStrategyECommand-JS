// Classe do carro:
class Carro{
    constructor(modelo){
        this.modelo = modelo;
        this.ligado = false;
    }
}

// Receiver:
class CarroReceiver{
    constructor(){
        this.carro = null;
    }

    // Métodos:
    setCarro(carro){
        this.carro = carro;
    }
    ligar(){
        if(!this.carro.ligado){
            this.carro.ligado = true;
            alert("O " +  this.carro.modelo + " foi ligado!");
            return true;
        } else{
            alert("O " +  this.carro.modelo + " já está ligado");
            return false;
        }
    }
    desligar(){
        if(this.carro.ligado){
            this.carro.ligado = false;
            alert("O " + this.carro.modelo+ " foi desligado.");
            return true;
        } else{
            alert("O " + this.carro.modelo + " já está desligado");
            return false;
        }
    }
}

// Interface do Command:
class Command{
    execute(){}
    undo(){}
}

// Comandos:
class ComandoLigar extends Command{
    constructor(receiver){
        super();
        this.receiver = receiver;
    }
    // Métodos:
    execute(){ 
        return this.receiver.ligar();
    }
    undo(){
        return this.receiver.desligar();
    }
}
class ComandoDesligar extends Command{
    constructor(receiver){
        super();
        this.receiver = receiver;
    }
    // Métodos:
    execute(){
        return this.receiver.desligar();
    }  
    undo(){
        return this.receiver.ligar();
    }
}

// Histórico:
class Historico{
    #comandos = [];
    // Métodos:
    adicionar(command){
        this.#comandos.push(command);
    }
    undo(){
        if(this.#comandos.length > 0){
            this.#comandos.pop().undo();
        } else{
            alert("Sem comandos para reverter!");
        }
    }
    getHistorico(){
        return this.#comandos;
    }
}

// Interface dos Invokers:
class Button{
    click(){}
}

// Invokers:
class ActionButton extends Button{
    constructor(command, historico){
        super();
        this.command = command;
        this.historico = historico;
    }
    click(){
        if(this.command.execute()){
            
        }
        this.historico.adicionar(this.command);
    }
}
class UndoButton extends Button{
    constructor(historico){
        super();
        this.historico = historico;
    }
    click(){
        this.historico.undo();
    }
}



// === MAIN ===
// --- Criando os objetos do sistema ---
// Histórico:
const historico = new Historico();
// Receiver:
const receiver = new CarroReceiver();
// Command:
const ligarCommand = new ComandoLigar(receiver);
const desligarCommand = new ComandoDesligar(receiver);
// Invoker:
const ligarButton = new ActionButton(ligarCommand, historico);
const desligarButton = new ActionButton(desligarCommand, historico);
const undoButton = new UndoButton(historico);


// --- Criando Interface do Usuário ---
// Criando o carro:
let modelo = prompt("Digite o modelo do seu carro: ");
let meuCarro = new Carro(modelo);
receiver.setCarro(meuCarro);

// Menu:
let escolha;
do{
    escolha = parseInt(prompt(`Digite uma opção:
    1-Ligar
    2-Desligar
    3-Undo
    4-Mostrar histórico
    5-Sair`));

    switch(escolha){
        case 1:
            ligarButton.click();
            break;
        case 2:
            desligarButton.click();
            break;
        case 3:
            undoButton.click();
            break; 
        case 4:
            let h = historico.getHistorico();
            let lista = "";
            for(c of h){
                if(c === ligarCommand){
                    lista += "- Ligar \n";
                } else{
                    lista += "- Desligar \n"
                }
            }
            alert("== Histórico == \n" + lista);
            break;
        case 5:
            break;
        default:
            alert("ERRO: opção digitada inválida!!");
    }
} while(escolha != 5);