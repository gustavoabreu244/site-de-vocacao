 // INÍCIO DO JAVASCRIPT
        document.addEventListener('DOMContentLoaded', () => {

            // Mapeamento de cursos e suas descrições
            const courses = {
                'servicos-juridicos': 'Serviços Jurídicos: Para quem tem interesse em leis, regulamentos, documentação e processos de apoio jurídico.',
                'seguranca-trabalho': 'Segurança do Trabalho: Focado em normas de segurança, prevenção de acidentes e gestão de riscos em ambientes profissionais.',
                'recursos-humanos': 'Recursos Humanos: Ideal para quem gosta de lidar com pessoas, recrutamento, treinamento e gestão de equipes.',
                'marketing': 'Técnico em Marketing: Para quem é criativo e gosta de promover produtos e serviços, pesquisar o mercado e comunicar com o público.',
                'logistica': 'Técnico em Logística: Focado em organização de fluxos, distribuição de produtos, gestão de estoques e cadeias de suprimentos.',
                'informatica-internet': 'Técnico em Informática para Internet: Para quem se interessa por desenvolvimento web, bancos de dados, criação de websites e aplicativos.',
                'desenvolvimento-sistemas': 'Técnico em Desenvolvimento de Sistemas: Para quem gosta de lógica, programação, criação de softwares e aplicativos.',
                'cuidados-idosos': 'Técnico em Cuidados de Idosos: Voltado para o bem-estar e saúde de pessoas idosas, com foco em rotinas de cuidado e assistência.',
                'comercio-exterior': 'Técnico em Comércio Exterior: Para quem tem afinidade com negociações internacionais, importação, exportação e operações globais.',
                'administracao': 'Técnico em Administração: Focado em gestão de negócios, finanças, marketing e recursos humanos.',
            };
            
            // Mapeamento de imagens para os cursos (substitua os links)
            const courseImages = {
                'servicos-juridicos': 'https://img.myloview.com.br/adesivos/justica-escalas-logo-advogado-icone-de-sinal-de-escalas-de-justica-simbolo-do-tribunal-icone-grafico-abstrato-modelo-de-design-de-logotipo-simbolo-para-a-empresa-estilo-baixo-poli-700-141385596.jpg',
                'seguranca-trabalho': 'https://www.blogsegurancadotrabalho.com.br/wp-content/uploads/2013/08/logo-seguranca-do-trabalho.png',
                'recursos-humanos': 'https://img.favpng.com/6/18/5/logo-human-resource-management-business-inovar-consultoria-rh-png-favpng-ZVddRCSFuhprAuUYfaS70JXQ2.jpg',
                'marketing': 'https://png.pngtree.com/template/20191014/ourmid/pngtree-trade-market-logo-design-template-finance-logo-with-arrow-image_318280.jpg',
                'logistica': 'https://cdn-icons-png.freepik.com/512/45/45852.png',
                'informatica-internet': 'https://thumbs.dreamstime.com/b/inform%C3%A1tica-do-internet-e-%C3%ADcone-v%C3%A1-%C3%A0-ilustra%C3%A7%C3%A3o-fixada-web-vetor-108971570.jpg',
                'desenvolvimento-sistemas': 'https://cdn-icons-png.flaticon.com/512/4882/4882524.png',
                'cuidados-idosos': 'https://static.e-bordados.net/img/produtos/default/2076581.jpg',
                'comercio-exterior': 'https://www.ine.gob.bo/wp-content/uploads/2020/09/precios-internacionales-1.png',
                'administracao': 'https://i.pinimg.com/474x/76/85/be/7685bed7736e981db46fe66a6e269773.jpg',
            };
            
            // URLs das imagens de cada pergunta (substitua os links)
            const questionImageURLs = [
                'https://i.pinimg.com/originals/dc/2d/14/dc2d14bf8591b7ebe65203b02d0a4d45.jpg',
                'https://i.pinimg.com/736x/95/ee/e9/95eee9da31b6b5ac1ab1c164a88a1f95.jpg',
                'https://wallpapers.com/images/hd/dark-anime-scenery-vlkz1gknsnxzrfne.jpg',
                'https://img.freepik.com/fotos-premium/um-lago-de-montanha-com-um-lago-e-montanhas-ao-fundo_1153744-13445.jpg',
                'https://img.freepik.com/fotos-premium/lago-de-montanha-azul-escuro-cercado-por-colinas-arborizadas_124507-45180.jpg?semt=ais_incoming&w=740&q=80',
                'https://wallpapers.com/images/hd/red-mountains-4k-pc-iyqaq3h7p12d9vzc.jpg',
                'https://i.pinimg.com/originals/90/4d/b1/904db1c50aa9ac1a6f7bc970eafa307b.jpg',
                'https://img.freepik.com/fotos-premium/imagem-de-arvore-no-meio-de-um-lago-com-montanhas-ao-fundo-generative-ai_97167-3851.jpg?semt=ais_incoming&w=740&q=80',
                'https://i.pinimg.com/originals/6f/c5/7d/6fc57d35223abd546c5f584a8e0204f2.jpg',
                'https://i.pinimg.com/originals/5e/26/b6/5e26b62132aae554724512c88a19dc32.jpg',
                'https://img.freepik.com/free-photo/nature-beauty-display-serene-mountain-landscape-generated-by-ai_188544-15540.jpg?semt=ais_incoming&w=740&q=80',
                'https://img.freepik.com/free-photo/nature-beauty-reflected-tranquil-mountain-pond-generative-ai_188544-12810.jpg?semt=ais_incoming&w=740&q=80',
                'https://img.freepik.com/vetores-premium/uma-paisagem-serena-de-montanha-com-um-lago-e-um-sol-no-ceu_697880-16393.jpg',
                'https://i.pinimg.com/originals/a3/15/80/a3158011a18e623c4d25b68846ee9383.jpg',
                'https://c4.wallpaperflare.com/wallpaper/586/603/742/minimalism-4k-for-mac-desktop-wallpaper-preview.jpg',
            ];

            // URLs das imagens do Jogo da Memória (substitua os links)
            const memoryImages = [
                'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREoE_195gcgEBOnpzoCHjtfju0hZT-CJD6WQ&s',
                'https://t3.ftcdn.net/jpg/02/28/18/48/360_F_228184808_BwcnbLZRuqThsuWqDtx8dJRM6CmfLkHN.jpg',
                'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUoBoYtU_OSU2jTf4JAhng2x4kcebUVt_vFg&s',
                'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxCGjnJ7TaWrDJRN17nzSBkz6QmkMqUpJamw&s',
                'https://t4.ftcdn.net/jpg/03/82/29/97/360_F_382299782_xlFTYCOzUEh60Yzkuc0U18WBRne5amyO.jpg',
                'https://static.e-bordados.net/img/produtos/default/2076581.jpg',
                'https://www.getwet.com.br/wp-content/uploads/2021/06/logotipo-seguranca-do-trabalho-png.png',
                'https://img.myloview.com.br/adesivos/justica-escalas-logo-advogado-icone-de-sinal-de-escalas-de-justica-simbolo-do-tribunal-icone-grafico-abstrato-modelo-de-design-de-logotipo-simbolo-para-a-empresa-estilo-baixo-poli-700-141385596.jpg'
            ];

            // Dados do questionário com 15 perguntas
            const questions = [
                {
                    question: 'Em um universo de RPG como **Elden Ring**, você prefere ser um...',
                    options: [
                        { text: 'Mago, que estuda e domina magias complexas para resolver desafios.', courses: ['desenvolvimento-sistemas', 'informatica-internet', 'servicos-juridicos'] },
                        { text: 'Comerciante, que gerencia recursos e organiza rotas de comércio.', courses: ['administracao', 'logistica', 'comercio-exterior'] },
                        { text: 'Cavaleiro de elite, que protege e lidera outros guerreiros na batalha.', courses: ['seguranca-trabalho', 'recursos-humanos'] }
                    ]
                },
                {
                    question: 'Seu trabalho ideal seria como o de um **Leão**, que protege e lidera o grupo, ou um **Golfinho**, que se comunica e coopera em grupo?',
                    options: [
                        { text: 'Como um Leão, que comanda e supervisiona as atividades.', courses: ['administracao', 'logistica', 'seguranca-trabalho'] },
                        { text: 'Como um Golfinho, que trabalha em equipe e se relaciona com outros.', courses: ['recursos-humanos', 'marketing', 'cuidados-idosos'] },
                        { text: 'Nem um nem outro, prefiro ser como uma **Águia**, observando tudo de cima para encontrar a melhor estratégia.', courses: ['desenvolvimento-sistemas', 'servicos-juridicos', 'comercio-exterior'] }
                    ]
                },
                {
                    question: 'Você está assistindo à série **Game of Thrones**. O que te chama mais a atenção?',
                    options: [
                        { text: 'A engenhosidade das táticas de guerra e a organização das defesas.', courses: ['seguranca-trabalho', 'logistica'] },
                        { text: 'O planejamento das negociações e a gestão dos reinos.', courses: ['administracao', 'recursos-humanos', 'comercio-exterior'] },
                        { text: 'A criação dos mapas, estratégias e a comunicação entre os personagens.', courses: ['desenvolvimento-sistemas', 'marketing', 'informatica-internet'] }
                    ]
                },
                {
                    question: 'Seu hobby é mais voltado para...',
                    options: [
                        { text: 'Analisar e organizar documentos, regras e informações.', courses: ['servicos-juridicos', 'seguranca-trabalho', 'administracao'] },
                        { text: 'Cuidar de pessoas, sejam elas idosas ou com necessidades especiais.', courses: ['cuidados-idosos', 'recursos-humanos'] },
                        { text: 'Criar conteúdo, interagir com comunidades online e planejar eventos.', courses: ['marketing', 'comercio-exterior', 'recursos-humanos'] },
                        { text: 'Gerenciar suas finanças, orçamentos e planilhas.', courses: ['administracao', 'logistica'] }
                    ]
                },
                {
                    question: 'Em um filme de ficção científica, qual papel você gostaria de ter?',
                    options: [
                        { text: 'O de especialista em segurança, que protege a tripulação de ameaças.', courses: ['seguranca-trabalho', 'servicos-juridicos'] },
                        { text: 'O de técnico de comunicação, que garante o bom funcionamento das redes.', courses: ['informatica-internet', 'desenvolvimento-sistemas'] },
                        { text: 'O de líder da equipe de logística, que gerencia os recursos e suprimentos.', courses: ['logistica', 'comercio-exterior'] }
                    ]
                },
                {
                    question: 'Você é um **Urso**, que foca em um trabalho pesado e solitário, ou uma **Abelha**, que trabalha com precisão e colabora para o bem da colmeia?',
                    options: [
                        { text: 'Um Urso, que faz o trabalho braçal e se concentra em um projeto até o fim.', courses: ['servicos-juridicos', 'desenvolvimento-sistemas'] },
                        { text: 'Uma Abelha, que faz um trabalho detalhado e preciso em equipe.', courses: ['cuidados-idosos', 'marketing'] },
                        { text: 'Nenhum, prefiro ser como um **Lobo**, que trabalha em grupo para alcançar um objetivo comum.', courses: ['administracao', 'logistica', 'recursos-humanos'] }
                    ]
                },
                {
                    question: 'Em uma missão de **Star Trek**, você seria o...',
                    options: [
                        { text: 'Especialista em segurança de dados, que protege a rede da nave.', courses: ['informatica-internet', 'desenvolvimento-sistemas'] },
                        { text: 'Capitão, que toma as decisões estratégicas e lidera a tripulação.', courses: ['administracao', 'logistica'] },
                        { text: 'Oficial de logística, que garante que todos os suprimentos estejam no lugar certo.', courses: ['logistica', 'comercio-exterior'] }
                    ]
                },
                {
                    question: 'Você prefere planejar uma viagem detalhada ou ir explorando o destino sem um plano fixo?',
                    options: [
                        { text: 'Prefiro planejar tudo nos mínimos detalhes, desde a rota até o orçamento.', courses: ['administracao', 'logistica', 'comercio-exterior'] },
                        { text: 'Prefiro ter um plano base e me adaptar no caminho, descobrindo novos lugares.', courses: ['marketing', 'recursos-humanos'] }
                    ]
                },
                {
                    question: 'Em um mundo como o de **Minecraft**, qual é a sua principal tarefa?',
                    options: [
                        { text: 'Garantir que a base seja segura e livre de ameaças.', courses: ['seguranca-trabalho', 'servicos-juridicos'] },
                        { text: 'Gerenciar os recursos e criar cadeias de produção eficientes.', courses: ['logistica', 'administracao'] },
                        { text: 'Desenvolver novos sistemas de comunicação e automação.', courses: ['informatica-internet', 'desenvolvimento-sistemas'] }
                    ]
                },
                {
                    question: 'Se você pudesse ser um super-herói, qual poder escolheria?',
                    options: [
                        { text: 'Super inteligência para solucionar problemas complexos e criar novas tecnologias.', courses: ['desenvolvimento-sistemas', 'informatica-internet'] },
                        { text: 'A capacidade de inspirar e motivar as pessoas a trabalharem juntas.', courses: ['recursos-humanos', 'administracao', 'marketing'] },
                        { text: 'A habilidade de curar e proteger os outros.', courses: ['cuidados-idosos'] }
                    ]
                },
                {
                    question: 'Você é mais como uma **Formiga**, que trabalha arduamente no fluxo de trabalho do grupo, ou um **Castor**, que constrói e projeta com precisão?',
                    options: [
                        { text: 'Uma Formiga, focada em otimizar processos e garantir que a equipe funcione.', courses: ['logistica', 'recursos-humanos', 'administracao'] },
                        { text: 'Um Castor, focado em construir e manter sistemas sólidos.', courses: ['desenvolvimento-sistemas', 'informatica-internet', 'servicos-juridicos'] }
                    ]
                },
                {
                    question: 'O que te atrai mais em um jogo de estratégia como **Age of Empires**?',
                    options: [
                        { text: 'O gerenciamento dos recursos e o controle da economia.', courses: ['administracao', 'comercio-exterior', 'logistica'] },
                        { text: 'O desenvolvimento de novas tecnologias e comunicação para ganhar vantagem.', courses: ['desenvolvimento-sistemas', 'informatica-internet', 'marketing'] },
                        { text: 'A criação e aplicação de regras para manter a ordem.', courses: ['servicos-juridicos', 'seguranca-trabalho'] }
                    ]
                },
                {
                    question: 'Em um hospital, qual setor te deixaria mais fascinado?',
                    options: [
                        { text: 'A área de gestão, que cuida da logística e organização de todo o hospital.', courses: ['administracao', 'logistica'] },
                        { text: 'O setor que garante o bem-estar e a segurança de todos, tanto pacientes quanto funcionários.', courses: ['seguranca-trabalho', 'cuidados-idosos'] },
                        { text: 'A equipe de comunicação, que divulga campanhas e informações importantes.', courses: ['marketing', 'recursos-humanos'] }
                    ]
                },
                {
                    question: 'Seu sonho de trabalho envolve...',
                    options: [
                        { text: 'Ajudar a resolver problemas de pessoas, seja em suas carreiras ou em suas vidas.', courses: ['cuidados-idosos', 'recursos-humanos', 'servicos-juridicos'] },
                        { text: 'A criação de produtos digitais ou sistemas que facilitam a vida das pessoas.', courses: ['desenvolvimento-sistemas', 'informatica-internet'] },
                        { text: 'A gestão e organização de recursos e projetos complexos.', courses: ['administracao', 'marketing', 'logistica'] }
                    ]
                },
                {
                    question: 'Você se identifica mais com um **Pinguim**, que se move em grupos organizados, ou um **Camaleão**, que se adapta a qualquer ambiente?',
                    options: [
                        { text: 'Um Pinguim, porque você valoriza a ordem e a estrutura.', courses: ['logistica', 'seguranca-trabalho', 'servicos-juridicos'] },
                        { text: 'Um Camaleão, porque você tem facilidade para se adaptar a diferentes situações e pessoas.', courses: ['recursos-humanos', 'marketing', 'cuidados-idosos'] }
                    ]
                }
            ];

            // Seleção de elementos do DOM
            const introScreen = document.getElementById('intro-screen');
            const quizScreen = document.getElementById('quiz-screen');
            const resultsScreen = document.getElementById('results-screen');
            const bubbleChallengeScreen = document.getElementById('bubble-challenge-screen');
            const startButton = document.getElementById('start-button');
            const questionNumber = document.getElementById('question-number');
            const questionText = document.getElementById('question-text');
            const optionsContainer = document.getElementById('options-container');
            const nextButton = document.getElementById('next-button');
            const resultsList = document.getElementById('results-list');
            const imageContainer = document.getElementById('image-container');
            const challengeContainer = document.getElementById('challenge-container');
            
            // Novos elementos do Jogo da Velha
            const tictactoeScreen = document.getElementById('tictactoe-screen');
            const tictactoeContainer = document.getElementById('tictactoe-container');
            const tictactoeMessage = document.getElementById('tictactoe-message');
            const tictactoeNextButton = document.getElementById('tictactoe-next-button');

            // Novos elementos do Jogo da Memória
            const memoryGameScreen = document.getElementById('memory-game-screen');
            const memoryGameContainer = document.getElementById('memory-game-container');
            const memoryGameMessage = document.getElementById('memory-game-message');

            let currentQuestionIndex = 0;
            const scores = {};
            let selectedCourses = [];
            let bubblesToPop = 0;

            // Variáveis do Jogo da Velha
            let board = ['', '', '', '', '', '', '', '', ''];
            let currentPlayer = 'X';
            let gameActive = true;
            const winningConditions = [
                [0, 1, 2], [3, 4, 5], [6, 7, 8], // linhas
                [0, 3, 6], [1, 4, 7], [2, 5, 8], // colunas
                [0, 4, 8], [2, 4, 6] // diagonais
            ];

            // Variáveis do Jogo da Memória
            let hasFlippedCard = false;
            let lockBoard = false;
            let firstCard, secondCard;
            let matchedPairs = 0;


            // Funções de controle das telas
            function showScreen(screen) {
                document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
                screen.classList.add('active');
            }

            // Função para iniciar o quiz
            startButton.addEventListener('click', () => {
                showScreen(quizScreen);
                displayQuestion();
            });

            // Lógica do desafio de bolinhas
            function startBubbleChallenge() {
                showScreen(bubbleChallengeScreen);
                challengeContainer.innerHTML = '';
                bubblesToPop = 5 + Math.floor(Math.random() * 5); // Entre 5 e 9 bolinhas
                let bubblesPopped = 0;
                
                for(let i = 0; i < bubblesToPop; i++) {
                    const bubble = document.createElement('div');
                    bubble.classList.add('bubble');
                    bubble.style.left = `${Math.random() * 90}%`;
                    bubble.style.top = `${Math.random() * 90}%`;
                    bubble.style.backgroundColor = `hsl(${Math.random() * 360}, 70%, 50%)`; // Cores aleatórias

                    bubble.addEventListener('click', () => {
                        bubble.remove();
                        bubblesPopped++;
                        if (bubblesPopped === bubblesToPop) {
                            alert('Desafio completo! Bolinhas estouradas!');
                            showScreen(quizScreen);
                            displayQuestion();
                        }
                    });

                    challengeContainer.appendChild(bubble);
                }
            }

            // Lógica do Jogo da Velha
            function handleCellClick(e) {
                const clickedCell = e.target;
                const clickedCellIndex = parseInt(clickedCell.getAttribute('data-index'));

                if (board[clickedCellIndex] !== '' || !gameActive) {
                    return;
                }

                board[clickedCellIndex] = currentPlayer;
                clickedCell.textContent = currentPlayer;
                clickedCell.classList.add(currentPlayer.toLowerCase());

                checkResult();

                if (gameActive) {
                    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
                    tictactoeMessage.textContent = `Vez do jogador ${currentPlayer}`;
                    if (currentPlayer === 'O') {
                        setTimeout(handleAITurn, 500); // AI joga após 0.5s
                    }
                }
            }

            function handleAITurn() {
                if (!gameActive) return;

                let availableCells = [];
                for (let i = 0; i < board.length; i++) {
                    if (board[i] === '') {
                        availableCells.push(i);
                    }
                }
                
                // Lógica simples: escolhe uma célula aleatória
                const randomIndex = Math.floor(Math.random() * availableCells.length);
                const cellIndex = availableCells[randomIndex];

                board[cellIndex] = 'O';
                const cellElement = tictactoeContainer.querySelector(`[data-index="${cellIndex}"]`);
                cellElement.textContent = 'O';
                cellElement.classList.add('o');

                checkResult();
                currentPlayer = 'X';
                if (gameActive) {
                    tictactoeMessage.textContent = `Vez do jogador ${currentPlayer}`;
                }
            }

            function checkResult() {
                let roundWon = false;
                for (let i = 0; i < winningConditions.length; i++) {
                    const winCondition = winningConditions[i];
                    let a = board[winCondition[0]];
                    let b = board[winCondition[1]];
                    let c = board[winCondition[2]];
                    if (a === '' || b === '' || c === '') {
                        continue;
                    }
                    if (a === b && b === c) {
                        roundWon = true;
                        break;
                    }
                }

                if (roundWon) {
                    tictactoeMessage.textContent = `O jogador ${currentPlayer} venceu! 🎉`;
                    gameActive = false;
                    tictactoeNextButton.style.display = 'block';
                    return;
                }

                let roundDraw = !board.includes('');
                if (roundDraw) {
                    tictactoeMessage.textContent = 'O jogo terminou em empate! 🤝';
                    gameActive = false;
                    tictactoeNextButton.style.display = 'block';
                    return;
                }
            }

            function startTictactoeChallenge() {
                showScreen(tictactoeScreen);
                board = ['', '', '', '', '', '', '', '', ''];
                currentPlayer = 'X';
                gameActive = true;
                tictactoeMessage.textContent = 'Vez do jogador X';
                tictactoeNextButton.style.display = 'none';

                document.querySelectorAll('.cell').forEach(cell => {
                    cell.textContent = '';
                    cell.classList.remove('x', 'o');
                    cell.addEventListener('click', handleCellClick, { once: true });
                });
            }
            
            tictactoeNextButton.addEventListener('click', () => {
                showScreen(quizScreen);
                displayQuestion();
            });

            // Lógica do Jogo da Memória
            function createBoard() {
                // Duplica as imagens para formar os pares
                let cardImages = [...memoryImages, ...memoryImages];
                cardImages.sort(() => 0.5 - Math.random()); // Embaralha as imagens

                memoryGameContainer.innerHTML = '';
                cardImages.forEach((imgSrc, index) => {
                    const card = document.createElement('div');
                    card.classList.add('memory-card');
                    card.dataset.name = imgSrc; // Usamos o URL como identificador do par

                    card.innerHTML = `
                        <div class="front-face"><img src="${imgSrc}" alt="Frente da carta"></div>
                        <div class="back-face" style="background-color: hsl(${index * 30}, 70%, 50%);"></div>
                    `;
                    
                    card.addEventListener('click', flipCard);
                    memoryGameContainer.appendChild(card);
                });
            }

            function flipCard() {
                if (lockBoard) return;
                if (this === firstCard) return;

                this.classList.add('flip');

                if (!hasFlippedCard) {
                    hasFlippedCard = true;
                    firstCard = this;
                    return;
                }

                secondCard = this;
                checkForMatch();
            }

            function checkForMatch() {
                let isMatch = firstCard.dataset.name === secondCard.dataset.name;

                if (isMatch) {
                    disableCards();
                    matchedPairs++;
                    if (matchedPairs === memoryImages.length) {
                        memoryGameMessage.textContent = 'Parabéns, você completou o jogo! 🎉';
                        setTimeout(() => {
                            showResults();
                        }, 1500);
                    }
                } else {
                    unflipCards();
                }
            }

            function disableCards() {
                firstCard.removeEventListener('click', flipCard);
                secondCard.removeEventListener('click', flipCard);
                resetBoard();
            }

            function unflipCards() {
                lockBoard = true;
                setTimeout(() => {
                    firstCard.classList.remove('flip');
                    secondCard.classList.remove('flip');
                    resetBoard();
                }, 1000);
            }

            function resetBoard() {
                [hasFlippedCard, lockBoard] = [false, false];
                [firstCard, secondCard] = [null, null];
            }
            
            function startMemoryGame() {
                showScreen(memoryGameScreen);
                matchedPairs = 0;
                memoryGameMessage.textContent = 'Encontre os pares!';
                createBoard();
            }

            // Função para exibir a pergunta atual
            function displayQuestion() {
                if (currentQuestionIndex < questions.length) {
                    const currentQuestion = questions[currentQuestionIndex];
                    questionNumber.textContent = `Pergunta ${currentQuestionIndex + 1} de ${questions.length}`;
                    questionText.innerHTML = currentQuestion.question;
                    optionsContainer.innerHTML = '';
                    selectedCourses = [];
                    nextButton.classList.remove('active');
                    imageContainer.innerHTML = `<img src="${questionImageURLs[currentQuestionIndex]}" alt="Imagem da pergunta" id="question-image">`;

                    currentQuestion.options.forEach(option => {
                        const optionElement = document.createElement('div');
                        optionElement.classList.add('option');
                        optionElement.textContent = option.text;
                        optionElement.addEventListener('click', () => {
                            document.querySelectorAll('.option').forEach(opt => opt.classList.remove('selected'));
                            optionElement.classList.add('selected');
                            selectedCourses = option.courses;
                            nextButton.classList.add('active');
                        });
                        optionsContainer.appendChild(optionElement);
                    });
                } else {
                    startMemoryGame(); // Chama o Jogo da Memória no final do quiz
                }
            }

            // Função para ir para a próxima pergunta ou desafio
            nextButton.addEventListener('click', () => {
                if (selectedCourses.length > 0) {
                    selectedCourses.forEach(course => {
                        scores[course] = (scores[course] || 0) + 1;
                    });
                    currentQuestionIndex++;
                    
                    if (currentQuestionIndex === 5) {
                        startBubbleChallenge();
                    } else if (currentQuestionIndex === 10) {
                        startTictactoeChallenge();
                    } else if (currentQuestionIndex === questions.length) { 
                        startMemoryGame();
                    } else {
                        displayQuestion();
                    }
                }
            });

            // Função para exibir os resultados
            function showResults() {
                showScreen(resultsScreen);
                const sortedScores = Object.entries(scores).sort(([, a], [, b]) => b - a);
                const topResults = sortedScores.slice(0, 3);
                resultsList.innerHTML = '';

                if (topResults.length === 0) {
                    resultsList.innerHTML = '<li>Não foi possível determinar um resultado preciso. Tente novamente!</li>';
                    return;
                }

                topResults.forEach(([courseKey, score]) => {
                    const courseName = courses[courseKey];
                    const listItem = document.createElement('li');
                    
                    const courseImage = document.createElement('img');
                    courseImage.src = courseImages[courseKey];
                    courseImage.alt = courseName;
                    courseImage.classList.add('course-image');
                    
                    const title = document.createElement('h3');
                    title.textContent = courseName.split(':')[0];
                    const description = document.createElement('p');
                    description.textContent = courseName.split(':')[1].trim();

                    const courseResultDiv = document.createElement('div');
                    courseResultDiv.classList.add('course-result');
                    
                    courseResultDiv.appendChild(courseImage);
                    courseResultDiv.appendChild(title);
                    courseResultDiv.appendChild(description);
                    
                    listItem.appendChild(courseResultDiv);
                    resultsList.appendChild(listItem);
                });
            }
        });
       // FIM DO JAVASCRIPT
        // ... (seu código existente)

// ... (encontre a função que inicia o jogo da memória)

function showMemoryGameScreen() {
    // ... (seu código existente)

    // Lógica do temporizador
    timeLeft = 30;
    timerDisplay.textContent = `Tempo: ${timeLeft}s`;

    timer = setInterval(() => {
        timeLeft--;
        timerDisplay.textContent = `Tempo: ${timeLeft}s`;

        if (timeLeft <= 0) {
            clearInterval(timer);
            // Chama a função que finaliza o jogo por tempo esgotado
            endMemoryGame('timeup'); 
        }
    }, 1000); // 1000 milissegundos = 1 segundo
}


// Crie uma nova função para parar o jogo
function endMemoryGame(reason) {
    clearInterval(timer); // Para o temporizador

    if (reason === 'timeup') {
        memoryGameMessage.textContent = 'Tempo esgotado! Tente novamente.';
        // Opcional: Desabilitar cliques nas cartas
        document.querySelectorAll('.memory-card').forEach(card => card.style.pointerEvents = 'none');
        // Você pode adicionar um botão para tentar de novo ou voltar ao quiz aqui
    } else if (reason === 'completed') {
        memoryGameMessage.textContent = 'Parabéns! Você completou o jogo!';
        // Chama a próxima parte do quiz ou mostra os resultados
        showResultsScreen();
    }
}

// Modifique sua lógica de "verificação de pares"
// No lugar de `showResultsScreen()`, chame `endMemoryGame('completed')`
// Exemplo:
// if (matchedPairs === courses.length / 2) {
//     endMemoryGame('completed');
// }
// Variáveis do temporizador
let timer;
let timeLeft = 30; // Começa com 5 segundos

// Elementos das telas
const screen1 = document.getElementById('screen-1');
const screen2 = document.getElementById('screen-2');
const timerDisplay = document.getElementById('timer-display');

// --- Função de Lógica do Temporizador ---
function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        timerDisplay.textContent = timeLeft;

        if (timeLeft <= 10) {
            clearInterval(timer);
            showNextScreen();
        }
    }, 1000); // A cada 1 segundo
}

// --- Função para Mudar de Tela ---
function showNextScreen() {
    // Remove a classe 'active' da tela atual (screen-1)
    screen1.classList.remove('active');
    
    // Adiciona a classe 'active' à próxima tela (screen-2)
    screen2.classList.add('active');
}

// Inicia o temporizador assim que a página é carregada
document.addEventListener('DOMContentLoaded', startTimer);
