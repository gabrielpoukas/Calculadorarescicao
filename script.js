// --- FUNÇÕES DE CÁLCULO DE DATA ---

// Calcula meses proporcionais para 13º e Férias (considerando 15 dias trabalhados no mês da saída)
function calcularMesesProporcionais(dataAdmissaoStr, dataSaidaStr) {
    const dataAdmissao = new Date(dataAdmissaoStr + 'T00:00:00');
    const dataSaida = new Date(dataSaidaStr + 'T00:00:00');
    
    let mesesNoAnoSaida = dataSaida.getMonth(); 
    
    const diasNoMesSaida = dataSaida.getDate();
    if (diasNoMesSaida >= 15) {
        mesesNoAnoSaida++;
    }
    
    if (dataAdmissao.getFullYear() === dataSaida.getFullYear()) {
         let mesesTrabalhados = mesesNoAnoSaida - dataAdmissao.getMonth();
         if (dataAdmissao.getDate() > 15 && dataAdmissao.getMonth() === dataSaida.getMonth()) {
            
            return 0;
         }
         return mesesTrabalhados;
    }

    return mesesNoAnoSaida; 
}
function calcularDiasAvisoPrevio(dataAdmissaoStr, dataSaidaStr) {
    const dataAdmissao = new Date(dataAdmissaoStr + 'T00:00:00');
    const dataSaida = new Date(dataSaidaStr + 'T00:00:00');

    const diferencaAnos = dataSaida.getFullYear() - dataAdmissao.getFullYear();
    const meses = (dataSaida.getMonth() - dataAdmissao.getMonth()) + 12 * diferencaAnos;
    const anosCompletos = Math.floor(meses / 12);
    
    // 30 dias fixos
    let diasAvisoPrevio = 30;

    if (anosCompletos > 1) {
        diasAvisoPrevio += (anosCompletos - 1) * 3;
    }
    
    return Math.min(diasAvisoPrevio, 90);
}


function calcularRescisao(salario, dataAdmissao, dataSaida, diasTrabalhadosMes, motivo, avisoPrevio, feriasVencidas) {
    const resultado = {
        verbas: [],
        descontos: [],
        totalProventos: 0,
        totalDescontos: 0,
        totalLiquido: 0
    };

    const valorSaldoSalario = (salario / 30) * diasTrabalhadosMes;
    resultado.verbas.push({ nome: 'Saldo de Salário', valor: valorSaldoSalario });
    
    const meses13Proporcional = calcularMesesProporcionais(dataAdmissao, dataSaida);
    const valor13Proporcional = (salario / 12) * meses13Proporcional;
    resultado.verbas.push({ 
        nome: `13º Salário Proporcional (${meses13Proporcional}/12)`, 
        valor: valor13Proporcional 
    });

    const mesesFeriasProporcionais = calcularMesesProporcionais(dataAdmissao, dataSaida);
    const valorFeriasProporcionais = (salario / 12) * mesesFeriasProporcionais;
    const tercoFeriasProporcionais = valorFeriasProporcionais / 3;
    if (mesesFeriasProporcionais > 0) {
        resultado.verbas.push({ 
            nome: `Férias Proporcionais (${mesesFeriasProporcionais}/12)`, 
            valor: valorFeriasProporcionais 
        });
        resultado.verbas.push({ 
            nome: `1/3 Constitucional Férias Prop.`, 
            valor: tercoFeriasProporcionais 
        });
    }
    
    if (motivo === 'sem-justa-causa') {
        const diasAvisoPrevio = calcularDiasAvisoPrevio(dataAdmissao, dataSaida);
        const valorDia = salario / 30;

        if (avisoPrevio === 'indenizado') {
            const valorAvisoPrevio = valorDia * diasAvisoPrevio;
            resultado.verbas.push({ 
                nome: `Aviso Prévio Indenizado (${diasAvisoPrevio} dias)`, 
                valor: valorAvisoPrevio 
            });
           
            resultado.verbas.push({ nome: '13º Salário sobre Aviso', valor: (salario / 12) });
            resultado.verbas.push({ nome: 'Férias sobre Aviso', valor: (salario / 12) });
            resultado.verbas.push({ nome: '1/3 Férias sobre Aviso', valor: (salario / 12) / 3 });
        }
        
        // b) Férias Vencidas + 1/3
        if (feriasVencidas === 'sim') {
            const valorFeriasVencidas = salario;
            const tercoFeriasVencidas = salario / 3;
            resultado.verbas.push({ nome: 'Férias Vencidas (1 período)', valor: valorFeriasVencidas });
            resultado.verbas.push({ nome: '1/3 Constitucional Férias Vencidas', valor: tercoFeriasVencidas });
        }
        
        const valorMultaFGTS = salario * 0.40;
        resultado.verbas.push({ nome: 'Multa FGTS (40% - Simulação)', valor: valorMultaFGTS });

    } else if (motivo === 'pedido-demissao') {
        
    } else if (motivo === 'justa-causa') {
       
    }
    
    resultado.totalProventos = resultado.verbas.reduce((acc, verba) => acc + verba.valor, 0);

    resultado.totalLiquido = resultado.totalProventos;

    return resultado;
}

function exibirResultado(dados) {
    const detalhesDiv = document.getElementById('detalhes-rescisao');
    detalhesDiv.innerHTML = '';
    let html = '<h3>PROVENTOS (O que você recebe)</h3>';
    
    if (dados.verbas.length === 0) {
        html += '<p>Nenhuma verba rescisória calculada para o tipo de rescisão selecionado.</p>';
    } else {
        dados.verbas.forEach(v => {
            html += `<p class="provento">${v.nome}: R$ ${v.valor.toFixed(2).replace('.', ',')}</p>`;
        });
    }

    html += '<h3 style="margin-top: 15px;">DESCONTOS (INSS e IRRF são ignorados nesta simulação)</h3>';
    
    if (dados.totalDescontos > 0) {
        dados.descontos.forEach(d => {
            html += `<p class="desconto">${d.nome}: R$ -${d.valor.toFixed(2).replace('.', ',')}</p>`;
        });
    } else {
        html += '<p class="desconto">Nenhum desconto (INSS/IRRF não inclusos)</p>';
    }

    html += `<p class="total">Total Bruto: R$ ${dados.totalProventos.toFixed(2).replace('.', ',')}</p>`;
    
    if (dados.totalDescontos > 0) {
        html += `<p class="total desconto">Total de Descontos: R$ ${dados.totalDescontos.toFixed(2).replace('.', ',')}</p>`;
        html += `<p class="total">Total Líquido Estimado: R$ <span class="provento">${dados.totalLiquido.toFixed(2).replace('.', ',')}</span></p>`;
    } else {
        html += `<p class="total">Total Estimado: R$ <span class="provento">${dados.totalLiquido.toFixed(2).replace('.', ',')}</span></p>`;
    }

    detalhesDiv.innerHTML = html;
}


const motivoSelect = document.getElementById('motivo');
const grupoAvisoPrevio = document.getElementById('grupo-aviso-previo');
const grupoFeriasVencidas = document.getElementById('grupo-ferias-vencidas');

motivoSelect.addEventListener('change', function() {
    // Esconde todos por padrão
    grupoAvisoPrevio.style.display = 'none';
    grupoFeriasVencidas.style.display = 'none';
    
    const motivo = this.value;

    if (motivo === 'sem-justa-causa') {
        grupoAvisoPrevio.style.display = 'block';
        grupoFeriasVencidas.style.display = 'block';
    } 
    
});



document.getElementById('form-rescisao').addEventListener('submit', function(e) {
    e.preventDefault();

    const salario = parseFloat(document.getElementById('salario').value);
    const dataAdmissao = document.getElementById('data-admissao').value;
    const dataSaida = document.getElementById('data-saida').value;
    const diasTrabalhadosMes = parseInt(document.getElementById('dias-trabalhados-mes').value);
    const motivo = document.getElementById('motivo').value;

    const avisoPrevio = motivo === 'sem-justa-causa' ? document.getElementById('aviso-previo').value : null;
    const feriasVencidas = motivo === 'sem-justa-causa' ? document.getElementById('ferias-vencidas').value : null;

    if (isNaN(salario) || !dataAdmissao || !dataSaida || isNaN(diasTrabalhadosMes)) {
        alert("Por favor, preencha todos os campos corretamente.");
        return;
    }
    
    const resultadoCalculo = calcularRescisao(
        salario, 
        dataAdmissao, 
        dataSaida, 
        diasTrabalhadosMes, 
        motivo, 
        avisoPrevio, 
        feriasVencidas
    );

    exibirResultado(resultadoCalculo);

    document.getElementById('resultado').scrollIntoView({ behavior: 'smooth' });
});