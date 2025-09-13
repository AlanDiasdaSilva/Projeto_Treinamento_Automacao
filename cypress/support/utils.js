// Função para gerar um número aleatório
export function gerarNumeroAleatorio(tamanho) {
  let num = '';
  for (let i = 0; i < tamanho; i++) {
    num += Math.floor(Math.random() * 10).toString();
  }
  return num;
}

// Função para gerar um número aleatório
export function gerarNumeroAleatorioInicialNumeroBordero(numeroBordero) {
 
   const numeroBordero1 = String(numeroBordero).padStart(4, '0');
   const numeroParcela = gerarNumeroAleatorio(6);
   const numeroGerado = numeroBordero1 + numeroParcela;

   return numeroGerado;
}

// Função para gerar um número aleatório
export function gerarNumeroAleatorioDataAtual() {
 
  const vencimento = new Date();
  vencimento.setMonth(vencimento.getMonth()); 
  const dia = vencimento.getDate().toString(); 
  const mes = String(vencimento.getMonth() + 1);
  const ano = vencimento.getFullYear().toString().slice(-2);
  const numeroParcela = gerarNumeroAleatorio(5);
  const numeroGerado = dia + mes + ano + numeroParcela;

   return numeroGerado;
}

// Função para calcular o dígito verificador (CPF ou CNPJ)
function calcularDigito(base, peso) {
  let soma = 0;
  for (let i = 0; i < base.length; i++) {
    soma += parseInt(base[i], 10) * peso[i];
  }
  const resto = soma % 11;
  return resto < 2 ? 0 : 11 - resto;
}

// Função para gerar um CPF válido
export function gerarCPF() {
  const base = gerarNumeroAleatorio(9);
  const peso1 = [10, 9, 8, 7, 6, 5, 4, 3, 2];
  const peso2 = [11, 10, 9, 8, 7, 6, 5, 4, 3, 2];

  const digito1 = calcularDigito(base, peso1);
  const digito2 = calcularDigito(base + digito1, peso2);

  return base + digito1 + digito2;
}
// Função para gerar um CPF com formatação
export function gerarCPFFormatado() {
  const base = gerarNumeroAleatorio(9);
  const peso1 = [10, 9, 8, 7, 6, 5, 4, 3, 2];
  const peso2 = [11, 10, 9, 8, 7, 6, 5, 4, 3, 2];

  const digito1 = calcularDigito(base, peso1);
  const digito2 = calcularDigito(base + digito1, peso2);
  const cpf = base + digito1 + digito2;
  console.log('gerado pela funcao', cpf);

  return cpf.replace(/^(\d{3})(\d{3})(\d{3})(\d{2})$/, "$1.$2.$3-$4");
}
//Função que formata o CPF que você inserir no parâmetro "cpf" da função
export function FormatadorDeCPF(cpf) {
  
  return cpf.replace(/^(\d{3})(\d{3})(\d{3})(\d{2})$/, "$1.$2.$3-$4");
}


// Função para gerar um CNPJ válido
export function gerarCNPJ() {
  const base = gerarNumeroAleatorio(8) + '0001';
  const peso1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  const peso2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];

  const digito1 = calcularDigito(base, peso1);
  const digito2 = calcularDigito(base + digito1, peso2);

  return base + digito1 + digito2;
}

//Função para gerar um CNPJ com formatação
export function gerarCNPJFormatado() {
  const base = gerarNumeroAleatorio(8) + '0001';
  const peso1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  const peso2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];

  const digito1 = calcularDigito(base, peso1);
  const digito2 = calcularDigito(base + digito1, peso2);

  const cnpj =  base + digito1 + digito2;
  return cnpj.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, "$1.$2.$3/$4-$5");
}
//Função que formata o CPF que você inserir no parâmetro "cnpj" da função
export function FormatadorDeCNPJ(cnpj) {
  
  return cnpj.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, "$1.$2.$3/$4-$5");
}

// Função para calcular o dígito verificador do RG
function calcularDigitoRG(base) {
  const peso = [2, 3, 4, 5, 6, 7, 8, 9];
  let soma = 0;

  for (let i = 0; i < base.length; i++) {
    soma += parseInt(base[i], 10) * peso[i];
  }

  const resto = soma % 11;
  if (resto === 0) return '0';
  if (resto === 1) return 'X';
  return (11 - resto).toString();
}

/// 
export function formatarCep(cep) {
 if (!cep || cep.length !== 8) return cep; // proteção básica
  return `${cep.slice(0, 5)}-${cep.slice(5)}`;
}

/// Função para gerar um RG válido
export function gerarRG() {
  const base = gerarNumeroAleatorio(8); // RG tem 8 dígitos base
  const digito = calcularDigitoRG(base);
  return base + digito;
}
// // Esta função gera uma data de vencimento válida,
// // adicionando 1 mês à data atual e sempre selecionando o dia 15.
export function geradorDeVencimentoValido() {
  const vencimento = new Date();
  vencimento.setMonth(vencimento.getMonth()+1); 
  //const dia = vencimento.getDate().toString();
  const dia = 15; 
  const mes = vencimento.toLocaleString('pt-BR', { month: 'long' });
  const ano = vencimento.getFullYear().toString(); 

  return `${dia} de ${mes} de ${ano}`; 
}

export function geradorDeVencimentoValidoRetroativo(dias,meses) {
  const vencimento = new Date();
  vencimento.setMonth(vencimento.getMonth() - meses); // Um mês anterior à data atual

  const dia = dias; // Dia fixo
  const mes = vencimento.toLocaleString('pt-BR', { month: 'long' });
  const ano = vencimento.getFullYear();

  return `${dia} de ${mes} de ${ano}`;
}

//Função gera da data de vencimento no formato ddmmyy, calculando a data atual + o dia passado no parametro da função
export function geradorDeVencimentoformato_ddmmyy(diasAposDataAtual) {     
  const vencimento = new Date();
  vencimento.setDate(vencimento.getDate() + diasAposDataAtual);

  const dia = String(vencimento.getDate()).padStart(2, '0');
  const mes = String(vencimento.getMonth() + 1).padStart(2, '0');
  const ano = vencimento.getFullYear().toString().slice(-2);

  return `${dia}${mes}${ano}`;
}

//Função gerar um vencimento no formato ddmmy retroativo. O subtração é feita baseado no valor do parâmetro "dias".
export function geradorDeVencimentoformato_ddmmyy_DiasAntesDataAtual(dias) {  
  const vencimento = new Date();
  vencimento.setDate(vencimento.getDate() - dias); // subtrai os dias da data atual

  const dia = String(vencimento.getDate()).padStart(2, '0');
  const mes = String(vencimento.getMonth() + 1).padStart(2, '0');
  const ano = vencimento.getFullYear().toString().slice(-2);

  return `${dia}${mes}${ano}`;
}

export function geradorDeVencimentoFormato_ISO8601() {
  const vencimento = new Date();
  vencimento.setMonth(vencimento.getMonth()+1); 
  //const dia = vencimento.getDate().toString();
  const dia = 15; 
  const mes = String(vencimento.getMonth() + 1).padStart(2, '0');
  const ano = vencimento.getFullYear().toString(); 

  return `${ano}-${mes}-${dia}`;
}

export function geradorDataAtualFormato_ISO8601() {
  const vencimento = new Date(); 
  const dia = String (vencimento.getDate()).padStart(2, '0');
  const mes = String(vencimento.getMonth() + 1).padStart(2, '0');
  const ano = vencimento.getFullYear().toString(); 

  return `${ano}-${mes}-${dia}`;
}

export function converterParaData(dataString) {
  const [dia, mes, ano] = dataString.split('/');
  return new Date(`${ano}-${mes}-${dia}`); 
}

export function converterDataParaAriaLabel(dataStr) {
  const [diaStr, mesStr, anoStr] = dataStr.split('/');

  const meses = [
    'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
    'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'
  ];

  const dia = parseInt(diaStr, 10);
  const mesIndex = parseInt(mesStr, 10) - 1;
  const mesNome = meses[mesIndex];
  const ano = anoStr;

  return `${dia} de ${mesNome} de ${ano}`;
}


export function gerarRazaoSocial() {
  const prefixos = [
      "Comercial", "Indústria", "Serviços", "Tecnologia", "Consultoria", "Distribuidora",
      "Importadora", "Exportadora", "Construtora", "Transportadora", "Desenvolvedora", "Financeira"
  ];

  const sufixos = [
      "Ltda", "S/A", "EIRELI", "ME", "MEI", "Holding", "Participações", "Incorporadora"
  ];

  const nomesFantasias = [
      "Solux", "Vortex", "Alpha", "Nexon", "Orbit", "Bravus", "Evolux", "Primax", "Zenith", "Optimus", "Aurum", "Maximus"
  ];

  const prefixo = prefixos[Math.floor(Math.random() * prefixos.length)];
  const nomeFantasia = nomesFantasias[Math.floor(Math.random() * nomesFantasias.length)];
  const sufixo = sufixos[Math.floor(Math.random() * sufixos.length)];

  return `${prefixo} ${nomeFantasia} ${sufixo}`;
}

export function geradorDeVencimentoExcel() {
  const vencimento = new Date(); 

  vencimento.setDate(vencimento.getDate() + 30); 

  const dia = vencimento.getDate().toString().padStart(2, '0');   
  const mes = (vencimento.getMonth() + 1).toString().padStart(2, '0'); 
  const ano = vencimento.getFullYear().toString();

  return `${dia}/${mes}/${ano}`; // Retorna no formato dd/mm/aaaa
}

// 
export function formatarCentavosParaMoeda(valorEmCentavos) {
  return (valorEmCentavos / 100).toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

export function geradorDeVencimentoValidoDiasAposDataAtual(diasAposDataAtual = 0) {
  const vencimento = new Date();
  vencimento.setDate(vencimento.getDate() + diasAposDataAtual);

  const dia = vencimento.getDate(); 
  const mes = vencimento.toLocaleString('pt-BR', { month: 'long' });
  const ano = vencimento.getFullYear();

  return `${dia} de ${mes} de ${ano}`;
}