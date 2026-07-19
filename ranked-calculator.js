// imports
import readline from 'readline-sync';
import figlet from 'figlet';

// cores por nível de rank
const cores = {
    'Ferro': '\x1b[90m',      // cinza
    'Bronze': '\x1b[33m',     // laranja/marrom
    'Prata': '\x1b[37m',      // branco
    'Ouro': '\x1b[93m',       // amarelo
    'Diamante': '\x1b[96m',   // ciano
    'Lendário': '\x1b[95m',   // roxo
    'Imortal': '\x1b[91m'     // vermelho/dourado
};

// cores de sistema (saldo positivo/negativo/zero, erro, boas-vindas)
const corPositivo = '\x1b[92m'; // verde
const corNegativo = '\x1b[91m'; // vermelho
const corNeutro = '\x1b[93m';   // amarelo
const corErro = '\x1b[91m';     // vermelho
const corTitulo = '\x1b[96m';   // ciano
const reset = '\x1b[0m';

// separador
const separador = '-'.repeat(79);

// função de calculo de partidas ganhas - partidas perdidas
function calculateRankedBalance(wins, losses) {
    return wins - losses;
}

// função de ranking a partir do calculo de partidas
function classifyRank(balance) {
    if (balance < 10) {
        return 'Ferro';
    } else if (balance <= 20) {
        return 'Bronze';
    } else if (balance <= 50) {
        return 'Prata';
    } else if (balance <= 80) {
        return 'Ouro';
    } else if (balance <= 90) {
        return 'Diamante';
    } else if (balance <= 100) {
        return 'Lendário';
    } else {
        return 'Imortal';
    }
}

// título do menu
console.log(`${corTitulo}${figlet.textSync('RANKED REVEAL', { font: 'Slant' })}${reset}`);

// variável controladora do loop principal
let continueRankCalculator = true;

while (continueRankCalculator) {
    console.log(separador);
    console.log(`${corTitulo}Bem-vindo(a)!${reset} Vamos calcular seu saldo e nível de rank.\n`);

    const wins = readline.questionInt('Insira o número de partidas ganhas: ');
    const losses = readline.questionInt('Insira o número de partidas perdidas: ');

    console.log(separador);

    if (wins === 0 && losses === 0) {
        console.log(`${corErro}Você ainda não jogou nenhuma partida — jogue ao menos uma para calcular seu rank!${reset}`);
    } else {
        const rankBalance = calculateRankedBalance(wins, losses);
        const rank = classifyRank(rankBalance);

        // define a cor do saldo dinamicamente, de acordo com o sinal
        let corSaldo;
        if (rankBalance > 0) {
            corSaldo = corPositivo;
        } else if (rankBalance < 0) {
            corSaldo = corNegativo;
        } else {
            corSaldo = corNeutro;
        }

        console.log(`O jogador tem saldo de ${corSaldo}${rankBalance}${reset} e está no nível de ${cores[rank]}${rank}${reset}`);
    }

    console.log(separador);

    // validação da resposta s/n
    let setLoop;
    let respostaValida = false;

    do {
        setLoop = readline.question('Gostaria de calcular novamente? (S/N): ').toUpperCase();
        respostaValida = setLoop === 'S' || setLoop === 'N';
        if (!respostaValida) {
            console.log(`\n${corErro}Resposta inválida! Digite apenas "S" ou "N".${reset}\n`);
        }
    } while (!respostaValida);

    continueRankCalculator = setLoop === 'S';
}

console.log(`${corTitulo}Até a próxima!${reset}`);