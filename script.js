const cells = document.querySelectorAll('.cell')
const titleHeader = document.querySelector('#titleHeader')
const xPlayerDisplay = document.querySelector('#xPlayerDisplay')
const oPlayerDisplay = document.querySelector('#oPlayerDisplay')
const restartBtn = document.querySelector('#restartBtn')

let player = 'X'
let isPauseGame = false
let isGameStart = false


const inputCells = ['', '', '',
                    '', '', '',
                    '', '', '']


const winConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], //rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], //columns
    [0, 4, 8], [2, 4, 6]//diagonals
]                   


cells.forEach((cell, index) => {
    cell.addEventListener('click', () => tapCell(cell, index))

})

function tapCell(cell, index) {
    
    if (cell.textContent == '' &&
        !isPauseGame
    )
    {
        isGameStart = true
        updatecell(cell, index)
        if (!checkWinner()) {
            changePlayer()
            randomPick()
        }
    }

}  

function updatecell(cell, index) {
    cell.textContent = player
    inputCells[index] = player
    cell.style.color = (player == 'X') ? '#1892ea' : '#a737ff'
}

function  changePlayer() {
    player = (player == 'X') ? 'O' : 'X'
}

function randomPick() {
    isPauseGame = true

    setTimeout(() => {
        let randomIndex
        do {
            randomIndex = Math.floor(Math.random() * inputCells.length)
        } while (
            inputCells[randomIndex] != ''
        )
        updatecell(cells[randomIndex], randomIndex, player)

        if (!checkWinner()) {
            changePlayer()
            isPauseGame = false
            return
        }
        player = (player == 'X') ? 'O' : 'X'
    }, 600)

 }

function checkWinner() {
    for (const [a, b, c] of winConditions){
        
        if (inputCells[a] == player &&
            inputCells[b] == player &&
            inputCells[c] == player    
        ) {
            declareWinner([a, b, c])
            return true
        }

    }

    if (inputCells.every(cell => cell != '')) {
        declareDraw()
        return true
    }
}

function declareWinner(winnerIndeces){
    titleHeader.textContent = `${player} Win`
    isPauseGame = true

    winnerIndeces.forEach((index) =>
        cells[index].style.background = '#2a2343'
    )

    restartBtn.style.visibility = 'visible'
}


function declareDraw() {
    titleHeader.textContent = 'Draw!'
    isPauseGame = true
    restartBtn.style.visibility = 'visible'
}

function choosePlayer(selectedPlayer) {

    if (!isGameStart) {
        player = selectedPlayer
        if (player == 'X') {
            xPlayerDisplay.classList.add('player-active')
            oPlayerDisplay.classList.remove('player-active')
        }
        else {
            xPlayerDisplay.classList.remove('player-active')
            oPlayerDisplay.classList.add('player-active')
        }
    }
}
restartBtn.addEventListener('click', () =>{
    restartBtn.style.visibility = 'hidden'
    inputCells.fill('')
    cells.forEach(cell =>{
        cell.textContent = ''
        cell.style.background = ''
    })
    isPauseGame = false
    isGameStart = false
    titleHeader.textContent = 'Choose'
})