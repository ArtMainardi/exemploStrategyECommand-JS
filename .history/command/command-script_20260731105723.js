// Classe do carro:
class Carro{
    constructor(modelo){
        this.modelo = modelo
        this.ligado = false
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
        } else{
            alert("O " +  this.carro.modelo + " já está ligado");
        }
    }
    desligar(){
        if(this.carro.ligado){
            this.carro.ligado = false;
            alert("O " + this.carro.modelo+ " foi desligado.");
        } else{
            alert("O " + this.carro.modelo + " já está desligado");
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
        this.receiver = receiver 
    }
    // Métodos:
    execute(){ 
        this.receiver.ligar() 
    }
    undo(){
        this.receiver.desligar() 
    }
}
class ComandoDesligar extends Command{
    constructor(receiver){
        this.receiver = receiver
    }
    // Métodos:
    execute(){
        this.receiver.desligar() 
    }  
    undo(){
        this.receiver.ligar()
    }
}

// Histórico:
class Historico{
    constructor(){
        this.#comandos = [];
    }
    // Métodos:
    adicionar(command){
        this.#comandos.add(command);
    }
    undo(){
        return this.#command.pop();
    }
    getHistorico(){
        return this.#comandos;
    }
}

// Inokers:
class Button{
    constructor(command, historico){
        this.command = command;
        this.historico = historico;
    }
    click(){
        command.execute();
        this.historico.adicionar(command);
    }
}
class UndoButton extends Button{
    constructor(historico){
        this.historico = historico;
    }
    click(){
        this.historico.undo();
    }
}



// === MAIN ===
// --- Criando os objetos do sistema ---
// Histórico:
const historico = new historico();
// Receiver:
const receiver = new CarroReceiver();
// Command:
const ligarCommand = new ComandoLigar(receiver);
const desligarCommand = new ComandoDesligar(receiver);
// Invoker:
const ligarButton = new Button(ligarCommand, historico);
const desligarButton = new Button(desligarCommand, historico);
const undoButton = new UndoButton(historico);


// --- Criando Interface do Usuário ---
// Criando o carro:
let modelo = prompt("Digite o modelo do seu carro: ");
let meuCarro = new Carro(modelo);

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
                historicoMostrar += "\nLigado"
            }else{
                historicoMostrar += "\nDesligado"
            }
        }
        alert(historicoMostrar)
    }
} while(escolha != 5);