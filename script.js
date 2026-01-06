// GAME STATE
const gameState = {
    teams: [
        { id: 1, name: 'Team 1', players: [1, 2, 3, 4], money: 0 },
        { id: 2, name: 'Team 2', players: [1, 2, 3, 4], money: 0 }
    ],
    currentTeamIndex: 0,
    selectedProduct: null,
    currentProblem: null,
    gamePhase: 'idle', // idle, roleplay, difficulty, problem, bonus
    assignedPlayers: {},
    timerInterval: null,
    timeLeft: 0,
    showEditMoney: false
};

// DOM ELEMENTS
const setupScreen = document.getElementById('setupScreen');
const gameScreen = document.getElementById('gameScreen');
const teamsContainer = document.getElementById('teamsContainer');
const addTeamBtn = document.getElementById('addTeamBtn');
const startGameBtn = document.getElementById('startGameBtn');

// Game screen elements
const scoreboardTeams = document.getElementById('scoreboardTeams');
const currentTeamName = document.getElementById('currentTeamName');
const toggleEditMoneyBtn = document.getElementById('toggleEditMoneyBtn');
const marketArea = document.getElementById('marketArea');
const productsGrid = document.getElementById('productsGrid');

// Panels
const roleplayPanel = document.getElementById('roleplayPanel');
const difficultyPanel = document.getElementById('difficultyPanel');
const problemPanel = document.getElementById('problemPanel');
const bonusPanel = document.getElementById('bonusPanel');

// INITIALIZATION
document.addEventListener('DOMContentLoaded', () => {
    renderTeamSetup();
    setupEventListeners();
});

// SETUP SCREEN FUNCTIONS
function renderTeamSetup() {
    teamsContainer.innerHTML = '';
    
    gameState.teams.forEach(team => {
        const teamCard = document.createElement('div');
        teamCard.className = 'team-card';
        
        teamCard.innerHTML = `
            <div class="team-header">
                <input type="text" class="team-name-input" value="${team.name}" data-team-id="${team.id}">
                ${gameState.teams.length > 2 ? `<button class="remove-team-btn" data-team-id="${team.id}">✕</button>` : ''}
            </div>
            <div class="players-list" id="players-${team.id}">
                ${team.players.map(playerNum => `
                    <div class="player-item">
                        <span class="player-number">Player ${playerNum}</span>
                        ${team.players.length > 1 ? `<button class="remove-player-btn" data-team-id="${team.id}" data-player="${playerNum}">Remove</button>` : ''}
                    </div>
                `).join('')}
            </div>
            <button class="btn btn-green full-width" data-action="add-player" data-team-id="${team.id}">+ Add Player</button>
        `;
        
        teamsContainer.appendChild(teamCard);
    });
}

function addTeam() {
    const newId = Math.max(...gameState.teams.map(t => t.id)) + 1;
    gameState.teams.push({
        id: newId,
        name: `Team ${newId}`,
        players: [1, 2, 3, 4],
        money: 0
    });
    renderTeamSetup();
}

function removeTeam(teamId) {
    if (gameState.teams.length > 2) {
        gameState.teams = gameState.teams.filter(t => t.id !== teamId);
        renderTeamSetup();
    }
}

function renameTeam(teamId, newName) {
    const team = gameState.teams.find(t => t.id === teamId);
    if (team) {
        team.name = newName;
    }
}

function addPlayer(teamId) {
    const team = gameState.teams.find(t => t.id === teamId);
    if (team) {
        const newPlayerNum = Math.max(...team.players, 0) + 1;
        team.players.push(newPlayerNum);
        renderTeamSetup();
    }
}

function removePlayer(teamId, playerNum) {
    const team = gameState.teams.find(t => t.id === teamId);
    if (team && team.players.length > 1) {
        team.players = team.players.filter(p => p !== playerNum);
        renderTeamSetup();
    }
}

function startGame() {
    setupScreen.classList.add('hidden');
    gameScreen.classList.remove('hidden');
    gameState.currentTeamIndex = 0;
    renderGameScreen();
    renderProducts();
}

// GAME SCREEN FUNCTIONS
function renderGameScreen() {
    renderScoreboard();
    updateCurrentTurnBanner();
}

function renderScoreboard() {
    scoreboardTeams.innerHTML = '';
    
    gameState.teams.forEach((team, index) => {
        const teamScore = document.createElement('div');
        teamScore.className = `team-score ${index === gameState.currentTeamIndex ? 'active' : ''}`;
        
        teamScore.innerHTML = `
            <div class="team-score-name">${team.name}</div>
            <div class="team-score-money">€${team.money.toFixed(2)}</div>
            <div class="edit-money-section ${gameState.showEditMoney ? 'visible' : ''}" id="edit-${team.id}">
                <input type="number" step="0.01" class="edit-money-input" placeholder="New amount" data-team-id="${team.id}">
                <button class="update-money-btn" data-team-id="${team.id}">Update</button>
            </div>
        `;
        
        scoreboardTeams.appendChild(teamScore);
    });
}

function updateCurrentTurnBanner() {
    currentTeamName.textContent = gameState.teams[gameState.currentTeamIndex].name;
}

function toggleEditMoney() {
    gameState.showEditMoney = !gameState.showEditMoney;
    toggleEditMoneyBtn.textContent = gameState.showEditMoney ? 'Hide Edit' : 'Edit Money';
    renderScoreboard();
}

function updateTeamMoney(teamId, newAmount) {
    const team = gameState.teams.find(t => t.id === teamId);
    const amount = parseFloat(newAmount);
    if (team && !isNaN(amount)) {
        team.money = amount;
        renderScoreboard();
    }
}

function addMoney(teamId, amount) {
    const team = gameState.teams.find(t => t.id === teamId);
    if (team) {
        team.money += amount;
        renderScoreboard();
    }
}

function renderProducts() {
    productsGrid.innerHTML = '';
    
    PRODUCTS.forEach(product => {
        const productCard = document.createElement('button');
        productCard.className = 'product-card';
        productCard.dataset.product = product.name;
        
        productCard.innerHTML = `
            <div class="product-emoji">${product.emoji}</div>
            <div class="product-name">${product.name}</div>
        `;
        
        productsGrid.appendChild(productCard);
    });
}

function getRandomPlayer(teamId) {
    const team = gameState.teams.find(t => t.id === teamId);
    const randomIndex = Math.floor(Math.random() * team.players.length);
    return team.players[randomIndex];
}

function selectProduct(productName) {
    const product = PRODUCTS.find(p => p.name === productName);
    gameState.selectedProduct = product;
    gameState.gamePhase = 'roleplay';
    
    const currentTeam = gameState.teams[gameState.currentTeamIndex];
    gameState.assignedPlayers = {
        greetings: getRandomPlayer(currentTeam.id),
        askProduct: getRandomPlayer(currentTeam.id)
    };
    
    showRoleplayPanel();
}

function showRoleplayPanel() {
    hideAllPanels();
    marketArea.classList.add('hidden');
    roleplayPanel.classList.remove('hidden');
    
    document.getElementById('roleplayProductIcon').textContent = gameState.selectedProduct.emoji;
    document.getElementById('roleplayTitle').textContent = `Oral Role-Play: ${gameState.selectedProduct.name}`;
    document.getElementById('player1').textContent = gameState.assignedPlayers.greetings;
    document.getElementById('player2').textContent = gameState.assignedPlayers.askProduct;
}

function handleEnglishOK() {
    gameState.gamePhase = 'difficulty';
    showDifficultyPanel();
}

function handleEnglishNotOK() {
    nextTurn();
}

function showDifficultyPanel() {
    hideAllPanels();
    difficultyPanel.classList.remove('hidden');
    
    document.getElementById('difficultyProductIcon').textContent = gameState.selectedProduct.emoji;
}

function selectDifficulty(difficulty) {
    const problems = PROBLEMS[gameState.selectedProduct.name][difficulty];
    const randomProblem = problems[Math.floor(Math.random() * problems.length)];
    
    gameState.currentProblem = randomProblem;
    gameState.timeLeft = randomProblem.timeLimit;
    gameState.gamePhase = 'problem';
    
    showProblemPanel();
    startTimer();
}

function showProblemPanel() {
    hideAllPanels();
    problemPanel.classList.remove('hidden');
    
    document.getElementById('problemProductIcon').textContent = gameState.selectedProduct.emoji;
    document.getElementById('problemDescription').textContent = gameState.currentProblem.description;
    document.getElementById('answerInput').value = '';
    document.getElementById('answerInput').focus();
    updateTimerDisplay();
}

function startTimer() {
    stopTimer();
    gameState.timerInterval = setInterval(() => {
        gameState.timeLeft--;
        updateTimerDisplay();
        
        if (gameState.timeLeft <= 0) {
            handleWrongAnswer();
        }
    }, 1000);
}

function stopTimer() {
    if (gameState.timerInterval) {
        clearInterval(gameState.timerInterval);
        gameState.timerInterval = null;
    }
}

function updateTimerDisplay() {
    const timeLeftSpan = document.getElementById('timeLeft');
    const timerDisplay = document.getElementById('timerDisplay');
    
    timeLeftSpan.textContent = gameState.timeLeft;
    
    if (gameState.timeLeft <= 10) {
        timerDisplay.classList.add('warning');
    } else {
        timerDisplay.classList.remove('warning');
    }
}

function checkAnswer() {
    const userAnswer = parseFloat(document.getElementById('answerInput').value);
    const correctAnswer = gameState.currentProblem.correctAnswer;
    
    // Allow small tolerance for floating point comparison
    const tolerance = 0.01;
    const isCorrect = Math.abs(userAnswer - correctAnswer) < tolerance;
    
    if (isCorrect) {
        stopTimer();
        addMoney(gameState.teams[gameState.currentTeamIndex].id, gameState.currentProblem.reward);
        
        const currentTeam = gameState.teams[gameState.currentTeamIndex];
        gameState.assignedPlayers = {
            ...gameState.assignedPlayers,
            explainMath: getRandomPlayer(currentTeam.id),
            goodbye: getRandomPlayer(currentTeam.id)
        };
        
        gameState.gamePhase = 'bonus';
        showBonusPanel();
    } else {
        handleWrongAnswer();
    }
}

function handleWrongAnswer() {
    stopTimer();
    alert('Wrong answer or time is up!');
    nextTurn();
}

function showBonusPanel() {
    hideAllPanels();
    bonusPanel.classList.remove('hidden');
    
    document.getElementById('currentReward').textContent = gameState.currentProblem.reward;
    document.getElementById('possibleReward').textContent = gameState.currentProblem.reward * 2;
    document.getElementById('player3').textContent = gameState.assignedPlayers.explainMath;
    document.getElementById('player4').textContent = gameState.assignedPlayers.goodbye;
}

function handleBonusOK() {
    addMoney(gameState.teams[gameState.currentTeamIndex].id, gameState.currentProblem.reward);
    nextTurn();
}

function handleBonusNotOK() {
    nextTurn();
}

function nextTurn() {
    gameState.selectedProduct = null;
    gameState.currentProblem = null;
    gameState.gamePhase = 'idle';
    gameState.assignedPlayers = {};
    stopTimer();
    
    gameState.currentTeamIndex = (gameState.currentTeamIndex + 1) % gameState.teams.length;
    
    hideAllPanels();
    marketArea.classList.remove('hidden');
    updateCurrentTurnBanner();
    renderScoreboard();
}

function hideAllPanels() {
    roleplayPanel.classList.add('hidden');
    difficultyPanel.classList.add('hidden');
    problemPanel.classList.add('hidden');
    bonusPanel.classList.add('hidden');
}

// EVENT LISTENERS
function setupEventListeners() {
    // Setup screen events
    addTeamBtn.addEventListener('click', addTeam);
    startGameBtn.addEventListener('click', startGame);
    
    teamsContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('remove-team-btn')) {
            const teamId = parseInt(e.target.dataset.teamId);
            removeTeam(teamId);
        }
        
        if (e.target.classList.contains('remove-player-btn')) {
            const teamId = parseInt(e.target.dataset.teamId);
            const playerNum = parseInt(e.target.dataset.player);
            removePlayer(teamId, playerNum);
        }
        
        if (e.target.dataset.action === 'add-player') {
            const teamId = parseInt(e.target.dataset.teamId);
            addPlayer(teamId);
        }
    });
    
    teamsContainer.addEventListener('input', (e) => {
        if (e.target.classList.contains('team-name-input')) {
            const teamId = parseInt(e.target.dataset.teamId);
            renameTeam(teamId, e.target.value);
        }
    });
    
    // Game screen events
    toggleEditMoneyBtn.addEventListener('click', toggleEditMoney);
    
    scoreboardTeams.addEventListener('click', (e) => {
        if (e.target.classList.contains('update-money-btn')) {
            const teamId = parseInt(e.target.dataset.teamId);
            const input = document.querySelector(`.edit-money-input[data-team-id="${teamId}"]`);
            updateTeamMoney(teamId, input.value);
            input.value = '';
        }
    });
    
    productsGrid.addEventListener('click', (e) => {
        const productCard = e.target.closest('.product-card');
        if (productCard) {
            const productName = productCard.dataset.product;
            selectProduct(productName);
        }
    });
    
    // Roleplay panel events
    document.getElementById('englishOkBtn').addEventListener('click', handleEnglishOK);
    document.getElementById('englishNotOkBtn').addEventListener('click', handleEnglishNotOK);
    
    // Difficulty panel events
    difficultyPanel.addEventListener('click', (e) => {
        const difficultyCard = e.target.closest('.difficulty-card');
        if (difficultyCard) {
            const difficulty = difficultyCard.dataset.difficulty;
            selectDifficulty(difficulty);
        }
    });
    
    // Problem panel events
    document.getElementById('submitAnswerBtn').addEventListener('click', checkAnswer);
    document.getElementById('answerInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            checkAnswer();
        }
    });
    
    // Bonus panel events
    document.getElementById('bonusOkBtn').addEventListener('click', handleBonusOK);
    document.getElementById('bonusNotOkBtn').addEventListener('click', handleBonusNotOK);
}