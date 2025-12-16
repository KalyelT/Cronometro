document.addEventListener('DOMContentLoaded', () => {
  const visor = document.getElementById('display');
  const btnIniciarParar = document.getElementById('iniciarParar');
  const btnVolta = document.getElementById('volta');
  const btnZerar = document.getElementById('zerar');
  const secVoltas = document.getElementById('voltas');
  const listaVoltas = document.getElementById('listaVoltas');

  let inicio = 0;
  let decorrido = 0; // milissegundos
  let intervalo = null;
  let ultimaVolta = 0;
  let contadorVoltas = 0;

  const preencher = (v, n = 2) => String(v).padStart(n, '0');

  function formatarTempo(ms) {
    const totalCentis = Math.floor(ms / 10);
    const centis = totalCentis % 100;
    const totalSegundos = Math.floor(totalCentis / 100);
    const segundos = totalSegundos % 60;
    const minutos = Math.floor(totalSegundos / 60) % 60;
    const horas = Math.floor(totalSegundos / 3600);
    return `${preencher(horas)}:${preencher(minutos)}:${preencher(segundos)},${preencher(centis)}`;
  }

  function atualizarVisor() {
    visor.textContent = formatarTempo(decorrido);
  }

  function atualizarBotoes() {
    if (intervalo) {
      btnIniciarParar.textContent = 'Parar';
      btnVolta.disabled = false;
      btnZerar.disabled = false;
    } else {
      btnIniciarParar.textContent = decorrido > 0 ? 'Continuar' : 'Iniciar';
      btnVolta.disabled = true;
      btnZerar.disabled = decorrido === 0;
    }
  }

  function iniciar() {
    inicio = Date.now() - decorrido;
    intervalo = setInterval(() => {
      decorrido = Date.now() - inicio;
      atualizarVisor();
    }, 10);
    atualizarBotoes();
  }

  function parar() {
    clearInterval(intervalo);
    intervalo = null;
    atualizarBotoes();
  }

  function zerar() {
    parar();
    decorrido = 0;
    ultimaVolta = 0;
    contadorVoltas = 0;
    listaVoltas.innerHTML = '';
    secVoltas.classList.add('escondido');
    atualizarVisor();
    atualizarBotoes();
  }

  function volta() {
    if (!intervalo) return;
    contadorVoltas += 1;
    const tempoVolta = decorrido - ultimaVolta;
    ultimaVolta = decorrido;

    const li = document.createElement('li');
    li.innerHTML = `<span>Volta ${contadorVoltas}</span><span>${formatarTempo(tempoVolta)}</span>`;
    listaVoltas.prepend(li);
    secVoltas.classList.remove('escondido');
  }

  // Inicializa
  atualizarVisor();
  atualizarBotoes();

  btnIniciarParar.addEventListener('click', () => {
    if (intervalo) parar(); else iniciar();
  });

  btnVolta.addEventListener('click', () => volta());
  btnZerar.addEventListener('click', () => zerar());

  // Atalhos: Espaço inicia/para, V registra volta, R zera
  document.addEventListener('keydown', (e) => {
    const tecla = e.key.toLowerCase();
    if (e.code === 'Space') {
      e.preventDefault();
      btnIniciarParar.click();
    }
    if (tecla === 'v') {
      btnVolta.click();
    }
    if (tecla === 'r') {
      btnZerar.click();
    }
  });
});
