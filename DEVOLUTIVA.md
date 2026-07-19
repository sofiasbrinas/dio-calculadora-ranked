# Devolutiva — Calculadora de Partidas Rankeadas

## 📋 Sobre este documento

Esta devolutiva documenta o processo de desenvolvimento da solução para o desafio "Calculadora de Partidas Rankeadas", detalhando como os requisitos propostos foram atendidos, inconsistências identificadas no enunciado original, as decisões técnicas tomadas para resolvê-las, os problemas de configuração de ambiente enfrentados, e melhorias identificadas para versões futuras.

---

## 🎯 O desafio

Criar uma função que recebe a quantidade de vitórias e derrotas de um jogador, calcula o saldo de partidas rankeadas (vitórias - derrotas) e classifica o jogador em um nível de rank. O enunciado completo está disponível no [README.md](./README.md) deste repositório.

---

## 📦 Stack e dependências

| Biblioteca | Versão | Finalidade |
|---|---|---|
| [readline-sync](https://www.npmjs.com/package/readline-sync) | `^1.4.10` | Leitura de input do usuário via terminal de forma síncrona. |
| [figlet](https://www.npmjs.com/package/figlet) | `^1.11.2` | Geração do título "RANKED REVEAL" em ASCII art, exibido no cabeçalho da aplicação. |

**Ambiente:**
- Node.js `v24.12.0`
- Módulo: ES Modules (`"type": "module"` no `package.json`)

**Instalação:**
```bash
npm install
```

**Execução:**
```bash
node ranked-calculator.js
```

---

## ⚠️ Inconsistências identificadas no enunciado

Durante o desenvolvimento, foram identificados dois pontos em que o enunciado original não fornece diretrizes claras ou apresenta uma incoerência lógica. Ambos foram analisados e resolvidos por decisão própria, documentados abaixo.

### 1. Critério de classificação desconectado do cálculo pedido

O enunciado solicita explicitamente que a função calcule o saldo de partidas (`vitórias - derrotas`), mas define as faixas de classificação de rank utilizando apenas o número bruto de **vitórias**, sem considerar as derrotas:

> *"Se vitórias for menor do que 10 = Ferro (...) Se vitórias for maior ou igual a 101 = Imortal"*

Isso tornaria o cálculo do saldo funcionalmente inútil para a lógica de decisão — ele seria computado, mas não influenciaria o resultado da classificação, sendo usado apenas como texto de exibição. Do ponto de vista de design, um jogador com 100 vitórias e 100 derrotas (saldo zero) seria classificado como "Lendário" pelo critério literal do enunciado, o que não reflete adequadamente seu desempenho real.

**Decisão tomada:** classificar o rank com base no **saldo de partidas** (`balance`), e não nas vitórias brutas. Essa abordagem é mais consistente com o propósito de um sistema de ranking competitivo, onde o desempenho líquido é mais representativo da habilidade do jogador do que a contagem isolada de vitórias.

```js
function classifyRank(balance) {
    if (balance < 10) {
        return 'Ferro';
    } else if (balance <= 20) {
        return 'Bronze';
    }
    // ...
}
```

### 2. Caso não tratado: jogador sem partidas jogadas

O enunciado não especifica o comportamento esperado quando o jogador informa `0` vitórias e `0` derrotas. Sem tratamento, esse caso cairia automaticamente na faixa "Ferro", colocando um jogador inativo no mesmo nível de alguém que efetivamente jogou e perdeu partidas.

**Decisão tomada:** adicionar uma verificação explícita para esse cenário, exibindo uma mensagem informativa em vez de atribuir um rank:

```js
if (wins === 0 && losses === 0) {
    console.log('Você ainda não jogou nenhuma partida — jogue ao menos uma para calcular seu rank!');
}
```

---

## ✅ Como os requisitos foram atendidos

### 1. Variáveis

| Variável | Tipo de dado | Finalidade |
|---|---|---|
| `wins` | `number` | Quantidade de vitórias informada pelo jogador |
| `losses` | `number` | Quantidade de derrotas informada pelo jogador |
| `rankBalance` | `number` | Resultado do cálculo `wins - losses` |
| `rank` | `string` | Nível de classificação resultante |
| `continueRankCalculator` | `boolean` | Controla a repetição do loop principal |
| `setLoop` / `respostaValida` | `string` / `boolean` | Controle da validação da resposta "continuar?" |
| `cores` | `object` | Mapeia cada rank a um código de cor ANSI |
| `corSaldo` | `string` | Cor ANSI aplicada dinamicamente ao saldo, conforme seu sinal |

### 2. Operadores

- **Relacionais** (`<`, `<=`, `>`): nas faixas de classificação e na comparação de sinal do saldo.
- **Aritmético** (`-`): no cálculo do saldo dentro da função `calculateRankedBalance`.
- **Lógicos** (`&&`, `||`): na verificação de partidas zeradas e na validação da resposta s/n.
- **De igualdade estrita** (`===`): nas comparações de string (`wins === 0`, `setLoop === 'S'`).
- **Ternário** (`? :`): utilizável como alternativa mais compacta à decisão de cor do saldo (ver seção de melhorias).

### 3. Laços de repetição

- **`while` principal** — repete todo o processo (captura de dados, cálculo, classificação, exibição) enquanto o usuário desejar calcular o rank de outro jogador.
- **`do...while` de validação de resposta** — repete a pergunta "Gostaria de calcular novamente?" até que a resposta seja estritamente `S` ou `N`, evitando que qualquer outra entrada seja interpretada incorretamente.

### 4. Estruturas de decisão

- Cadeia de `if / else if / else` em `classifyRank`, classificando o saldo nas sete faixas de rank.
- `if` para tratar o caso de partidas zeradas.
- `if / else if / else` para determinar a cor dinâmica do saldo (positivo, negativo ou neutro).
- `if` dentro do loop de validação de resposta.

### 5. Funções

A lógica de negócio foi dividida em duas funções com responsabilidade única, sem efeitos colaterais (funções puras — recebem dados e retornam resultado, sem ler input ou imprimir na tela):

```js
function calculateRankedBalance(wins, losses) {
    return wins - losses;
}

function classifyRank(balance) {
    // ...
    return rank;
}
```

Essa separação torna cada função testável isoladamente e reutilizável fora do contexto de terminal, caso seja necessário no futuro (por exemplo, em uma API ou testes automatizados).

### 6. Saída conforme especificação

A mensagem final segue o formato solicitado no enunciado, com adição de destaque visual (cores) para saldo e rank:

```
O jogador tem saldo de {rankBalance} está no nível de {rank}
```

---

## 🎨 Extras implementados (além do escopo mínimo)

Seguindo o mesmo padrão visual estabelecido no desafio anterior (Classificador de Nível de Herói):

- **Título em ASCII art**: "RANKED REVEAL", gerado com a biblioteca `figlet` (fonte `Slant`), exibido no cabeçalho da aplicação.
- **Cores por rank**: cada nível (Ferro → Imortal) possui uma cor ANSI fixa associada, aplicada ao resultado final.
- **Cor dinâmica do saldo**: diferentemente da cor do rank (fixa por nível), a cor do saldo é calculada em tempo de execução, de acordo com seu sinal:

```js
let corSaldo;
if (rankBalance > 0) {
    corSaldo = corPositivo;   // verde
} else if (rankBalance < 0) {
    corSaldo = corNegativo;   // vermelho
} else {
    corSaldo = corNeutro;     // amarelo, para saldo exatamente zero
}
```

  Essa lógica reforça visualmente o desempenho do jogador: saldo positivo em verde (mais vitórias que derrotas), negativo em vermelho (mais derrotas que vitórias), e neutro em amarelo (saldo zero, empate entre vitórias e derrotas).

- **Fluxo de múltiplas consultas**: o programa permite calcular o rank de vários jogadores em uma única execução.
- **Separação de cores de sistema e de domínio**: cores de erro, título e feedback (`corErro`, `corTitulo`, `corPositivo`, `corNegativo`, `corNeutro`) ficam isoladas do objeto `cores`, que é dedicado exclusivamente ao mapeamento de rank — mesma convenção adotada no projeto anterior.

---

## 🔧 Decisões técnicas e justificativas

| Decisão | Alternativa considerada | Justificativa |
|---|---|---|
| Duas funções (`calculateRankedBalance` e `classifyRank`) | Uma única função fazendo tudo | Mantém responsabilidade única por função, facilitando testes e reuso — cálculo e classificação são conceitos distintos, mesmo que relacionados. |
| Classificação por saldo, não por vitórias brutas | Seguir o enunciado literalmente (classificar por `wins`) | Ver seção "Inconsistências identificadas no enunciado", item 1. |
| Verificação de partidas zeradas antes da classificação | Deixar cair na faixa "Ferro" por padrão | Ver seção "Inconsistências identificadas no enunciado", item 2. |
| Cor do saldo calculada dinamicamente via `if/else if/else` | Operador ternário aninhado | Prioriza legibilidade sobre concisão — para três ramos de decisão, o ternário aninhado tende a ficar menos legível que a estrutura condicional explícita. |
| `let setLoop = setLoop.toUpperCase()` (reatribuição explícita) | Comparar sem normalizar caixa | Strings em JavaScript são imutáveis — `.toUpperCase()` retorna uma nova string e não modifica a original, portanto a reatribuição é necessária. |

---

## 🐛 Problemas encontrados e resolvidos durante o desenvolvimento

1. **`ReferenceError` na variável `rank`** — atribuída dentro da função sem declaração prévia. **Resolvido** refatorando para `return` direto em cada branch da decisão, eliminando a variável intermediária.

2. **Loop infinito** — a lógica de "deseja continuar?" estava posicionada fora do `while`, fazendo com que a variável de controle nunca fosse atualizada dentro do laço. **Resolvido** movendo toda a interação de continuidade para dentro do bloco do `while`.

3. **Variáveis duplicadas (shadowing)** — `wins` e `losses` declaradas tanto fora quanto dentro do loop, tornando as declarações externas inúteis. **Resolvido** removendo as declarações redundantes.

4. **`.toUpperCase()` sem reatribuição** — chamado sem capturar o retorno, sem efeito sobre a variável original. **Resolvido** com `setLoop = setLoop.toUpperCase()`.

5. **Ausência de validação da resposta s/n** — inicialmente, qualquer entrada diferente de `'S'` era silenciosamente tratada como "não continuar". **Resolvido** com um `do...while` dedicado, seguindo o mesmo padrão já validado no desafio anterior.

6. **Ambiente: Code Runner travando com `code=1` em execuções demoradas** — o Code Runner, por padrão, executa scripts no painel OUTPUT (somente leitura), incompatível com a leitura síncrona de input do `readline-sync`. Isso fazia o processo ficar preso aguardando uma entrada que nunca chegava, encerrando com erro após tempos de execução anormalmente longos. **Resolvido** habilitando a opção `"code-runner.runInTerminal": true` nas configurações do VS Code, forçando a execução em um terminal interativo real.

7. **Warning `MODULE_TYPELESS_PACKAGE_JSON` persistente** — reaparecia mesmo após a correção do `package.json`, devido a logs acumulados de execuções anteriores no painel OUTPUT (que não é limpo automaticamente entre execuções). Não era um erro novo, apenas histórico visual acumulado.

---

## 🚧 Melhorias futuras

- **Correção do bug de acentuação do `readline-sync` no Windows**: assim como identificado no desafio anterior (Classificador de Nível de Herói), este projeto herda o mesmo problema — em terminais como MINGW64/Git Bash, caracteres acentuados (ç, ã, é) podem ser exibidos incorretamente, pois a code page do terminal não está em UTF-8 por padrão. Possíveis encaminhamentos:
  - Executar `chcp 65001` no terminal antes de rodar o script;
  - Configurar `process.stdout.setEncoding('utf8')` (e possivelmente `process.stdin.setEncoding('utf8')`) diretamente no código;
  - Verificar o encoding do arquivo no editor (deve ser `UTF-8`, não `UTF-8 with BOM`).
- **Validação de entradas negativas**: `wins` e `losses` ainda não são validados quanto a valores negativos. Adicionar um `do...while` de validação para ambos os campos, seguindo o padrão já utilizado para a validação de XP no desafio do Herói.
- **Alinhamento do enunciado com a equipe/instrutor**: revisar se a intenção original do desafio era classificar por vitórias brutas ou por saldo, confirmando se a decisão tomada está alinhada ao objetivo pedagógico do exercício.
- **Testes automatizados**: cobrir os limites exatos de cada faixa de saldo (ex: balance = 9, 10, 11, 20, 21...), garantindo que alterações futuras não quebrem a lógica de classificação.
- **Uso de `chalk`**: substituir os códigos ANSI manuais pela biblioteca `chalk`, deixando o código de estilização mais legível.
- **Modularização**: extrair `cores`, cores de sistema e separador para um arquivo utilitário compartilhado entre os desafios da série (ex: `utils/display.js`), caso o padrão visual continue sendo reaproveitado em desafios futuros.