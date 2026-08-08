class Calculadora {
  constructor(display, historyList) {
    this.display = display;
    this.historyList = historyList;
    this.historico = [];
    this.limpar();
  }

  limpar() {
    this.valorAtual = '0';
    this.valorAnterior = '';
    this.operacao = undefined;
  }

  apagar() {
    if (this.valorAtual === '0') return;
    this.valorAtual = this.valorAtual.toString().slice(0, -1);
    if (this.valorAtual === '') this.valorAtual = '0';
  }

  adicionarDigito(digito) {
    if (digito === '.' && this.valorAtual.includes('.')) return;
    if (this.valorAtual === '0' && digito !== '.') {
      this.valorAtual = digito;
    } else {
      this.valorAtual += digito;
    }
  }

  escolherOperacao(operacao) {
    if (this.valorAtual === '') return;
    if (this.valorAnterior !== '') {
      this.calcular();
    }
    this.operacao = operacao;
    this.valorAnterior = this.valorAtual;
    this.valorAtual = '';
  }

  calcularUnico(operacao) {
    let atual = parseFloat(this.valorAtual);
    if (isNaN(atual)) return;
    let expressao = "";
    let resultado = "";

    if (operacao === 'raiz') {
      resultado = Math.sqrt(atual);
      expressao = `√${atual}`;
    } else if (operacao === 'porcento') {
      resultado = atual / 100;
      expressao = `${atual}%`;
    } else if (operacao === 'sign') {
      resultado = atual * -1;
      this.valorAtual = resultado.toString();
      return;
    }

    this.adicionarAoHistorico(expressao, resultado);
    this.valorAtual = resultado.toString();
    this.operacao = undefined;
    this.valorAnterior = '';
  }

  calcular() {
    let calculo;
    const anterior = parseFloat(this.valorAnterior);
    const atual = parseFloat(this.valorAtual);

    if (isNaN(anterior) || isNaN(atual)) return;

    let simbolo = "";

    switch (this.operacao) {
      case 'adicao':
        calculo = anterior + atual;
        simbolo = "+";
        break;
      case 'subtracao':
        calculo = anterior - atual;
        simbolo = "-";
        break;
      case 'multiplicacao':
        calculo = anterior * atual;
        simbolo = "×";
        break;
      case 'divisao':
        calculo = anterior / atual;
        simbolo = "÷";
        break;
      case 'potenciacao':
        calculo = anterior ** atual;
        simbolo = "^";
        break;
      default:
        return;
    }

    const expressao = `${anterior} ${simbolo} ${atual}`;
    this.adicionarAoHistorico(expressao, calculo);

    this.valorAtual = calculo.toString();
    this.operacao = undefined;
    this.valorAnterior = '';
  }

  adicionarAoHistorico(expressao, resultado) {
    this.historico.unshift({ expressao, resultado });
    if (this.historico.length > 10) {
      this.historico.pop();
    }
    this.atualizarHistorico();
  }

  limparHistorico() {
    this.historico = [];
    this.atualizarHistorico();
  }

  atualizarHistorico() {
    this.historyList.innerHTML = '';
    this.historico.forEach(item => {
      const li = document.createElement('li');
      li.classList.add('history__item');
      li.innerHTML = `<span class="expr">${item.expressao}</span> <span class="eq">=</span> <span class="res">${item.resultado}</span>`;
      this.historyList.appendChild(li);
    });
  }

  atualizarDisplay() {
    this.display.innerText = this.valorAtual || this.valorAnterior || '0';
  }
}

const display = document.getElementById('display');
const historyList = document.getElementById('history-list');
const calculadora = new Calculadora(display, historyList);

document.querySelectorAll('[data-digit]').forEach(botao => {
  botao.addEventListener('click', () => {
    calculadora.adicionarDigito(botao.dataset.digit);
    calculadora.atualizarDisplay();
  });
});

document.querySelectorAll('[data-op]').forEach(botao => {
  botao.addEventListener('click', () => {
    const op = botao.dataset.op;
    if (op === 'raiz' || op === 'porcento') {
      calculadora.calcularUnico(op);
    } else {
      calculadora.escolherOperacao(op);
    }
    calculadora.atualizarDisplay();
  });
});

document.querySelectorAll('[data-action]').forEach(botao => {
  botao.addEventListener('click', () => {
    const action = botao.dataset.action;
    if (action === 'clear') {
      calculadora.limpar();
    } else if (action === 'backspace') {
      calculadora.apagar();
    } else if (action === 'equals') {
      calculadora.calcular();
    } else if (action === 'sign') {
      calculadora.calcularUnico('sign');
    } else if (action === 'history-clear') {
      calculadora.limparHistorico();
    }
    calculadora.atualizarDisplay();
  });
});