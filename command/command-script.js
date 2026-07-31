// === PATTERN COMMAND ===

// Classe do carro:
class Carro {
    constructor(modelo) {
        this.modelo = modelo;
        this.ligado = false;
    }
}

// Receiver:
class CarroReceiver {
    constructor() {
        this.carro = null;
    }

    setCarro(carro) {
        this.carro = carro;
    }

    ligar() {
        if (!this.carro.ligado) {
            this.carro.ligado = true;
            return true;
        } else {
            return false;
        }
    }

    desligar() {
        if (this.carro.ligado) {
            this.carro.ligado = false;
            return true;
        } else {
            return false;
        }
    }
}

// Interface do Command:
class Command {
    execute() {}
    undo() {}
    getNome() { return ""; }
}

// Comandos Concretos:
class ComandoLigar extends Command {
    constructor(receiver) {
        super();
        this.receiver = receiver;
    }

    execute() { 
        return this.receiver.ligar();
    }

    undo() {
        return this.receiver.desligar();
    }

    getNome() {
        return "ComandoLigar";
    }
}

class ComandoDesligar extends Command {
    constructor(receiver) {
        super();
        this.receiver = receiver;
    }

    execute() {
        return this.receiver.desligar();
    }  

    undo() {
        return this.receiver.ligar();
    }

    getNome() {
        return "ComandoDesligar";
    }
}

// Histórico:
class Historico {
    #comandos = [];

    adicionar(command) {
        this.#comandos.push(command);
    }

    // CORREÇÃO: Retorna o objeto do comando desfeito para a interface tratar
    undo() {
        if (this.#comandos.length > 0) {
            const comandoRemovido = this.#comandos.pop();
            comandoRemovido.undo();
            return comandoRemovido;
        }
        return null;
    }

    getHistorico() {
        return this.#comandos;
    }
}

// Invokers:
class Button {
    click() {}
}

class ActionButton extends Button {
    constructor(command, historico) {
        super();
        this.command = command;
        this.historico = historico;
    }

    // CORREÇÃO: Retorna true se a execução teve sucesso, false se não alterou estado
    click() {
        const comSucesso = this.command.execute();
        if (comSucesso) {
            this.historico.adicionar(this.command);
            return true;
        }
        return false;
    }
}

class UndoButton extends Button {
    constructor(historico) {
        super();
        this.historico = historico;
    }

    // CORREÇÃO: Repassa o retorno do histórico (o comando desfeito)
    click() {
        return this.historico.undo();
    }
}


// === INTERFACE & BINDINGS ===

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
    window.location.href = "../index.html";
}

// Inicializa a tela
render();