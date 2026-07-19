// imports
import readline from 'readline-sync';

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

// variável controladora do loop principal
let continueRankCalculator = true;

while (continueRankCalculator) {
    const wins = readline.questionInt('Insira o número de partidas ganhas: ');
    const losses = readline.questionInt('Insira o número de partidas perdidas: ');

    if (wins === 0 && losses === 0) {
        console.log('Você ainda não jogou nenhuma partida — jogue ao menos uma para calcular seu rank!\n');
    } else {
        const rankBalance = calculateRankedBalance(wins, losses);
        const rank = classifyRank(rankBalance);
        console.log(`O jogador tem saldo de ${rankBalance} e está no nível de ${rank}\n`);
    }

    // validação da resposta s/n
    let setLoop;
    let respostaValida = false;

    // loop de validação
    do {
        setLoop = readline.question('Gostaria de calcular novamente? (S/N): ').toUpperCase();
        respostaValida = setLoop === 'S' || setLoop === 'N';
        if (!respostaValida) {
            console.log('Resposta inválida! Digite apenas "S" ou "N".\n');
        }
    } while (!respostaValida);

    continueRankCalculator = setLoop === 'S';
}

console.log('Até a próxima!');