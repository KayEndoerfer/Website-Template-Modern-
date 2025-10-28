// Smooth scroll for links with hash (#) in href
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault(); // Prevent default anchor behavior

        // Get the target section to scroll to
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        // Scroll to the target section smoothly
        targetElement.scrollIntoView({
            behavior: 'smooth' // Enables smooth scrolling
        });
    });
});

// Smooth scroll to Projects section when "See My Work" button is clicked
document.querySelector('.cta-button').addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector('#projects').scrollIntoView({
        behavior: 'smooth'
    });
});

// Form validation
document.querySelector('form').addEventListener('submit', function (e) {
    e.preventDefault(); // Prevent form submission

    // Get form values
    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    const message = this.querySelector('textarea').value;

    // Simple validation
    if (!name || !email || !message) {
        alert('Please fill out all fields.');
        return;
    }

    // If validation passes, you could submit the form or perform other actions
    alert('Thank you for your message!');
});

// JavaScript to handle flip and expand effect for each skill card
document.querySelectorAll('.flip-card').forEach(card => {
    card.addEventListener('click', function() {
        // Remove "flipped" class from other cards
        document.querySelectorAll('.flip-card').forEach(otherCard => {
            if (otherCard !== this) {
                otherCard.classList.remove('flipped');
            }
        });
        
        // Toggle the "flipped" class on the clicked card
        this.classList.toggle('flipped');
    });
});

// Load particles configuration from the JSON file
fetch('particles-config.json')
    .then(response => response.json())
    .then(config => {
        particlesJS("particles-js", config);
    })
    .catch(error => console.error('Error loading particles configuration:', error));



// animate titles dynamically -------------------------------------------------------------------------------------------------------------------------------------------------------------
// Select all section titles 

const sectionTitles = document.querySelectorAll('h2');

// Add a delay to each title's animation
sectionTitles.forEach((title, index) => {
    title.style.animationDelay = `${index * 0.3}s`; // Stagger by 0.3s
});


// Tic Tac Toe Game ----------------------------------------------------------------------------------------------------------------------------------------------------------------------
const board = Array(9).fill(null);
let currentPlayer = 'X';
let gameActive = true;

// Select Tic Tac Toe elements
const tictactoeBoard = document.getElementById('tictactoe-board');
const restartButton = document.getElementById('restart-game');
const tictactoeContainer = document.getElementById('tictactoe-container');

// Initialize the Tic Tac Toe board
function createBoard() {
    tictactoeBoard.innerHTML = ''; // Clear any existing cells
    board.forEach((_, i) => {
        const cell = document.createElement('div');
        cell.classList.add('tic-tac-toe-cell');
        cell.dataset.index = i;

        // Add click event listener to each cell
        cell.addEventListener('click', handleMove);
        tictactoeBoard.appendChild(cell);
    });
}

// Handle a Tic Tac Toe move
function handleMove(event) {
    const cellIndex = event.target.dataset.index;

    if (!board[cellIndex] && gameActive) {
        board[cellIndex] = currentPlayer;
        event.target.textContent = currentPlayer;

        if (checkWinner()) {
            alert(`${currentPlayer} wins!`);
            gameActive = false;
        } else if (board.every(cell => cell)) {
            alert('It\'s a draw!');
            gameActive = false;
        } else {
            currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        }
    }
}

// Check if there's a winner
function checkWinner() {
    const winningCombinations = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
    ];

    return winningCombinations.some(combination => {
        const [a, b, c] = combination;
        return board[a] && board[a] === board[b] && board[a] === board[c];
    });
}

// Restart the Tic Tac Toe game
restartButton.addEventListener('click', () => {
    board.fill(null);
    gameActive = true;
    currentPlayer = 'X';
    createBoard();
});

// Create the board initially
createBoard();


const projectCircles = document.querySelectorAll('.project-circle');
const modal = document.getElementById('project-modal');
const modalTitle = document.getElementById('modal-title');
const modalDescription = document.getElementById('modal-description');
const modalLink = document.getElementById('modal-link');

// Loop through project circles
projectCircles.forEach(circle => {
    circle.addEventListener('click', (e) => {
        const project = e.target.dataset.project;

        // Open the modal
        modal.style.display = 'block';

        if (project === 'project3') {
            // Show Tic Tac Toe game for Project 3
            tictactoeContainer.style.display = 'block';
            modalTitle.textContent = 'Tic Tac Toe Game';
            modalDescription.textContent = 'Play a classic game of Tic Tac Toe!';
            modalLink.style.display = 'none'; // Hide the link for this project
        } else {
            // Default behavior for other projects
            tictactoeContainer.style.display = 'none';
            modalTitle.textContent = `Project ${project}`;
            modalDescription.textContent = 'Project description goes here...';
            modalLink.style.display = 'block'; // Show the link for other projects
        }
    });
});

// Close modal
document.querySelector('.close').addEventListener('click', () => {
    modal.style.display = 'none';
});
