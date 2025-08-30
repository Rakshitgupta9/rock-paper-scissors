// Global variables
let currentUser = null;
let score = {
  win: 0,
  loss: 0,
  tie: 0,
  winPercent: 0
};

// Check if user is already logged in
function checkExistingUser() {
  const savedUser = localStorage.getItem('currentUser');
  if (savedUser) {
    currentUser = savedUser;
    loadUserScore();
    showGame();
  }
}

// Start game with username
function startGame() {
  const usernameInput = document.getElementById('username-input');
  const username = usernameInput.value.trim();

  if (username === '') {
    alert('Please enter your name to continue!');
    return;
  }

  if (username.length < 2) {
    alert('Name must be at least 2 characters long!');
    return;
  }

  currentUser = username;
  localStorage.setItem('currentUser', currentUser);

  // Load existing score for this user or create new
  loadUserScore();

  // Hide auth section and show game
  showGame();
}

// Load user's score from localStorage
function loadUserScore() {
  const userScoreKey = `score_${currentUser}`;
  const savedScore = localStorage.getItem(userScoreKey);

  if (savedScore) {
    score = JSON.parse(savedScore);
  } else {
    // Reset score for new user
    score = {
      win: 0,
      loss: 0,
      tie: 0,
      winPercent: 0
    };
  }

  updateDisplay();
}

// Save user's score to localStorage
function saveUserScore() {
  const userScoreKey = `score_${currentUser}`;
  localStorage.setItem(userScoreKey, JSON.stringify(score));
}

// Show game section
function showGame() {
  document.getElementById('auth-section').style.display = 'none';
  document.getElementById('game-section').style.display = 'block';

  // Update username display
  document.getElementById('user-display').textContent = currentUser;

  // Update score display
  updateDisplay();
}

// Logout function
function logout() {
  // Clear current user
  currentUser = null;
  localStorage.removeItem('currentUser');

  // Reset score
  score = {
    win: 0,
    loss: 0,
    tie: 0,
    winPercent: 0
  };

  // Clear username input
  document.getElementById('username-input').value = '';

  // Show auth section and hide game
  document.getElementById('auth-section').style.display = 'flex';
  document.getElementById('game-section').style.display = 'none';

  // Refresh page to ensure clean state
  setTimeout(() => {
    location.reload();
  }, 100);
}

// Update display with current score
function updateDisplay() {
  document.getElementById('winUpdate').textContent = score.win;
  document.getElementById('lossUpdate').textContent = score.loss;
  document.getElementById('tieUpdate').textContent = score.tie;
  document.getElementById('winperUpdate').textContent = score.winPercent;
}

// Game logic
function check(inp) {
  let result = '';
  let comPre = '';
  const pre = Math.random();

  if (pre >= 0 && pre < 1 / 3) {
    comPre = 'rock';
  } else if (pre >= 1 / 3 && pre < 2 / 3) {
    comPre = 'paper';
  } else {
    comPre = 'scissors';
  }

  if (inp === 'rock') {
    if (comPre === 'scissors') {
      result = 'WIN';
      score.win += 1;
    } else if (comPre === 'paper') {
      result = 'LOSS';
      score.loss += 1;
    } else {
      result = 'TIE';
      score.tie += 1;
    }
  } else if (inp === 'paper') {
    if (comPre === 'rock') {
      result = 'WIN';
      score.win += 1;
    } else if (comPre === 'scissors') {
      result = 'LOSS';
      score.loss += 1;
    } else {
      result = 'TIE';
      score.tie += 1;
    }
  } else if (inp === 'scissors') {
    if (comPre === 'paper') {
      result = 'WIN';
      score.win += 1;
    } else if (comPre === 'rock') {
      result = 'LOSS';
      score.loss += 1;
    } else {
      result = 'TIE';
      score.tie += 1;
    }
  }

  // Show result on the page
  showResultOnPage(result, inp, comPre);

  if (result === 'WIN' || result === 'LOSS') {
    score.winPercent = Math.round((score.win / (score.win + score.loss)) * 10000) / 100;
  }

  // Save score and update display
  saveUserScore();
  updateDisplay();
}

function showResultOnPage(result, playerChoice, computerChoice) {
  // Get move icons
  const moveIcons = {
    'rock': '✊',
    'paper': '✋',
    'scissors': '✌️'
  };

  // Update move displays
  document.getElementById('player-move').textContent = moveIcons[playerChoice];
  document.getElementById('computer-move').textContent = moveIcons[computerChoice];

  // Update result text
  const resultText = document.getElementById('result-text');
  const resultMessages = {
    'WIN': '🎉 YOU WIN! 🎉',
    'LOSS': '😔 YOU LOSE 😔',
    'TIE': '🤝 IT\'S A TIE! 🤝'
  };
  
  resultText.textContent = resultMessages[result];
  
  // Add result-specific styling
  resultText.className = 'result-text ' + result.toLowerCase();
  
  // Show results section
  const resultsSection = document.getElementById('results-section');
  resultsSection.style.display = 'block';
  
  // Auto-hide results after 5 seconds
  setTimeout(() => {
    resultsSection.style.display = 'none';
  }, 5000);
}

// Clear score function (keeping for potential future use)
function reset() {
  score.win = 0;
  score.loss = 0;
  score.tie = 0;
  score.winPercent = 0;

  saveUserScore();
  updateDisplay();

  // Show status message
  showStatusMessage('Score has been reset! 🎯', 3000);
  
  // Hide results section if it's showing
  document.getElementById('results-section').style.display = 'none';
}

// Show status message function
function showStatusMessage(message, duration = 3000) {
  // Remove existing status message if any
  const existingMessage = document.querySelector('.status-message');
  if (existingMessage) {
    existingMessage.remove();
  }

  // Create new status message
  const statusMessage = document.createElement('div');
  statusMessage.className = 'status-message';
  statusMessage.textContent = message;
  
  // Add to page
  document.body.appendChild(statusMessage);
  
  // Auto-remove after duration
  setTimeout(() => {
    if (statusMessage.parentNode) {
      statusMessage.remove();
    }
  }, duration);
}

// Add Enter key support for username input
document.addEventListener('DOMContentLoaded', function () {
  const usernameInput = document.getElementById('username-input');
  const startBtn = document.getElementById('start-btn');

  // Check for existing user on page load
  checkExistingUser();

  // Enter key support
  usernameInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
      startGame();
    }
  });

  // Focus on input field
  usernameInput.focus();
});