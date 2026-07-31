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
    getNome() {
        return "ComandoDesligar";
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
    getNome() {
        return "ComandoDesligar";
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
            this.historico.adicionar(this.command);
        }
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



// === INTERFACE & BINDINGS ===

// Instâncias Globais
const historico = new Historico();
const receiver = new CarroReceiver();
const meuCarro = new Carro("Mustang GT");
receiver.setCarro(meuCarro);

const ligarCommand = new ComandoLigar(receiver);
const desligarCommand = new ComandoDesligar(receiver);

const ligarButton = new ActionButton(ligarCommand, historico);
const desligarButton = new ActionButton(desligarCommand, historico);
const undoButton = new UndoButton(historico);


// Atualiza a tela baseada no estado do Carro e do Histórico
function render() {
    // 1. Atualiza Status do Carro
    const carDisplay = document.getElementById("carDisplay");
    const displayStatus = document.getElementById("displayStatus");
    const displayModelo = document.getElementById("displayModelo");

    displayModelo.innerText = meuCarro.modelo;

    if (meuCarro.ligado) {
        carDisplay.classList.add("ligado");
        displayStatus.innerText = "LIGADO ⚡";
    } else {
        carDisplay.classList.remove("ligado");
        displayStatus.innerText = "DESLIGADO 🛑";
    }

    // 2. Atualiza Pilha Visual de Histórico
    const historyList = document.getElementById("historyList");
    const emptyHistory = document.getElementById("emptyHistory");
    const listaComandos = historico.getHistorico();

    historyList.innerHTML = "";

    if (listaComandos.length === 0) {
        emptyHistory.style.display = "block";
    } else {
        emptyHistory.style.display = "none";
        listaComandos.forEach((cmd, index) => {
            const li = document.createElement("li");
            const isLigar = cmd instanceof ComandoLigar;

            li.className = `history-item ${isLigar ? 'item-ligar' : 'item-desligar'}`;
            li.innerHTML = `
                <span>#${index + 1} new ${cmd.getNome()}()</span>
                <small>${isLigar ? 'execute() -> ligar()' : 'execute() -> desligar()'}</small>
            `;
            historyList.appendChild(li);
        });
    }
}

// Handlers dos Botões de Ação
function clicarLigar() {
    const comSucesso = ligarButton.click();
    const infoText = document.getElementById("architectureText");

    if (comSucesso) {
        infoText.innerText = "Invoker (ActionButton) executou ComandoLigar.execute() -> Receiver alterou estado do Carro para LIGADO.";
    } else {
        infoText.innerText = "O carro já estava ligado! O comando não gerou alteração nem foi para o histórico.";
    }
    render();
}

function clicarDesligar() {
    const comSucesso = desligarButton.click();
    const infoText = document.getElementById("architectureText");

    if (comSucesso) {
        infoText.innerText = "Invoker (ActionButton) executou ComandoDesligar.execute() -> Receiver alterou estado do Carro para DESLIGADO.";
    } else {
        infoText.innerText = "O carro já estava desligado! O comando não gerou alteração nem foi para o histórico.";
    }
    render();
}

function clicarUndo() {
    const comandoRevertido = undoButton.click();
    const infoText = document.getElementById("architectureText");

    if (comandoRevertido) {
        infoText.innerText = `UndoButton removeu o último comando da pilha e chamou ${comandoRevertido.getNome()}.undo().`;
    } else {
        infoText.innerText = "Nenhum comando no histórico para desfazer!";
    }
    render();
}

function atualizarModelo() {
    const inputModelo = document.getElementById("modeloCarro").value;
    meuCarro.modelo = inputModelo || "Carro";
    render();
}

function voltar() {
    window.location.href = "index.html";
}

// Inicializa a tela
render();