const gridWidth = 10


const lShape = [
    [1,2,gridWidth+1,gridWidth*2 + 1],
    [gridWidth,gridWidth+1,gridWidth+2,gridWidth*2+2],
    [1,gridWidth+1, gridWidth*2, gridWidth*2 +1],
    [gridWidth, gridWidth*2, gridWidth*2+1, gridWidth *2 +2]
]

const zShape = [
    [gridWidth+1, gridWidth+2,gridWidth*2, gridWidth*2 +1],
    [0, gridWidth, gridWidth+1, gridWidth*2 +1],
    [gridWidth+1, gridWidth+2, gridWidth*2, gridWidth*2 +1],
    [0, gridWidth,gridWidth+1, gridWidth*2+1]
]

const tShape = [
    [1, gridWidth, gridWidth+1, gridWidth+2],
    [1, gridWidth+1, gridWidth+2, gridWidth*2+1],
    [gridWidth, gridWidth+1, gridWidth+2, gridWidth*2+1],
    [1, gridWidth, gridWidth+1, gridWidth*2+1]
]

const oShape = [
    [0,1,gridWidth, gridWidth+1],
    [0,1,gridWidth, gridWidth+1],
    [0,1,gridWidth, gridWidth+1],
    [0,1,gridWidth, gridWidth+1]
]

const iShape = [
    [1,gridWidth+1,gridWidth*2+1, gridWidth*3+1],
    [gridWidth, gridWidth+1, gridWidth+2, gridWidth+3],
    [1,gridWidth+1,gridWidth*2+1, gridWidth*3+1],
    [gridWidth, gridWidth+1, gridWidth+2, gridWidth+3]
]

const allShapes= [lShape, zShape, oShape, tShape, iShape]

const colors = ["blue", "green", "yellow", "red", "orange"]
let currentColor = Math.floor(Math.random() * colors.length)
let nextColor = colors[currentColor]



let currentRotation = 0
let randomShape = Math.floor(Math.random()*allShapes.length)
let currentShape= allShapes[randomShape][currentRotation]
let $gridSquares = Array.from(document.querySelectorAll(".grid div"))
let currentPosition = 3


function draw(){
    currentShape.forEach(squareIndex => {
        $gridSquares[squareIndex+currentPosition].classList.add('shapePainted', `${colors[currentColor]}`)
    })
}




function undraw(){
    currentShape.forEach(squareIndex => {
        $gridSquares[squareIndex+currentPosition].classList.remove('shapePainted', `${colors[currentColor]}`)
    })
}
const $restartButton = document.getElementById("restart-button")
$restartButton.addEventListener("click", ()=>{
    window.location.reload()
})


let timeMoveDown = 600
let timerId = null
const $startButton = document.getElementById('start-button')
$startButton.addEventListener("click", ()=>{
    draw()
    nextShape()
    if  (timerId){
        clearInterval(timerId)
        timerId = null
    } else{
        timerId = setInterval(moveDown,timeMoveDown)
    }
})

function moveDown(){
    freeze()
    undraw()
    currentPosition += 10
    draw()
}

function freeze(){
    if (currentShape.some(squareIndex =>
        $gridSquares[squareIndex + currentPosition + gridWidth].classList.contains("filled")
    )){
        currentShape.forEach(squareIndex=> $gridSquares[squareIndex+currentPosition].classList.add("filled"))
    
        currentRotation = 0
        randomShape = nextRandomShape
        currentShape= allShapes[randomShape][currentRotation]
        currentPosition = 3
        currentColor = nextColor
        gameOver()
        draw()
        checkRow()
        updateScore(5)
        nextShape()
        gameOver()
        }
}

function moveLeft(){
    const isLimit = currentShape.some(squareIndex =>(squareIndex+currentPosition)%gridWidth ===0)
     const isFilled = currentShape.some(squareIndex =>
        $gridSquares[squareIndex+currentPosition-1].classList.contains("filled"))
    
    
    if(isLimit){
        return
    }
    if(isFilled){
        return
    }
    
    undraw()
    currentPosition --
    draw()
}

function moveRight(){
    const isLimit = currentShape.some(squareIndex =>(squareIndex+currentPosition)%gridWidth ===9)
    const isFilled = currentShape.some(squareIndex =>
        $gridSquares[squareIndex + currentPosition + 1].classList.contains("filled"))
    
    
    if(isLimit){
        return
    }
    if(isFilled){
        return
    }
    undraw()
    currentPosition++
    draw()
}
function moveDownArrow(){
    freeze()
    undraw()
    currentPosition += 10
    draw()
}
function rotate(){
    
    undraw()
    if(currentRotation==currentShape.length-1){
        currentRotation = 0
    } else {
        currentRotation++
    }
    currentShape = allShapes[randomShape][currentRotation]

    const isLeftLimit = currentShape.some(squareIndex=> (squareIndex + currentPosition) % gridWidth===0)
    const isRightLimit = currentShape.some(squareIndex=> (squareIndex + currentPosition) % gridWidth===9)
    if (isLeftLimit && isRightLimit){
        if(currentRotation === 0 ){
            currentRotation = currentShape.length-1
        } else{
            currentRotation--
        }
        currentShape = allShapes[randomShape][currentRotation]
    }
    const isFilled = currentShape.some(squareIndex => 
        $gridSquares[squareIndex + currentPosition].classList.contains("filled")
    )
    if(isFilled){
        if(currentRotation === 0 ){
            currentRotation = currentShape.length-1
        } else{
            currentRotation--
        }
        currentShape = allShapes[randomShape][currentRotation]
    }
    draw()
}

let $grid = document.querySelector(".grid")
function checkRow(){
    for(let row = 0; row < $gridSquares.length; row += gridWidth){
        let currentRow = []

        for(let square = row; square < row + gridWidth; square++){
            currentRow.push(square)
        }
        const isRow = currentRow.every(square =>
            $gridSquares[square].classList.contains("shapePainted")
        )
        if(isRow){
            const squaresRemoved = $gridSquares.splice(row, gridWidth)
            squaresRemoved.forEach(square =>
                square.removeAttribute("class")
                
            )
            $gridSquares = squaresRemoved.concat($gridSquares)
            $gridSquares.forEach(square => $grid.append(square))
            updateScore(100)
        }
    }
}
const $miniGridSquares = document.querySelectorAll(".mini-grid div")
const miniGridWidth = 6
const nextPosition = 2
const possibleShapes = [
    [1,2,miniGridWidth+1,miniGridWidth*2 + 1],
    [miniGridWidth+1, miniGridWidth+2,miniGridWidth*2, miniGridWidth*2 +1],
    [0,1,miniGridWidth, miniGridWidth + 1],
    [1, miniGridWidth, miniGridWidth+1, miniGridWidth+2],
    [1,miniGridWidth + 1,miniGridWidth * 2 + 1, miniGridWidth * 3 + 1]
]
let nextRandomShape = Math.floor(Math.random()*possibleShapes.length)

function nextShape(){
    $miniGridSquares.forEach(square => square.classList.remove("nextPainted", `${colors[nextColor]}`))
    nextRandomShape = Math.floor(Math.random()*possibleShapes.length)
    nextColor = Math.floor(Math.random() * colors.length)
    const nextShape = possibleShapes[nextRandomShape]
    nextShape.forEach(squareIndex =>
        $miniGridSquares[squareIndex + nextPosition + miniGridWidth ].classList.add("nextPainted", `${colors[nextColor]}`)
    )
}
const $score = document.querySelector(".score")
let score = 0
function updateScore(value){
    score += value
    $score.textContent = score
    clearInterval(timerId)
    if (score <= 350){
        timeMoveDown = 600
    }
    else if (350 < score && score <= 700){
        timeMoveDown = 550
    } else if (700 < score && score <= 1100){
        timeMoveDown = 400
    }else if (1100 < score && score <= 1700){
        timeMoveDown = 250
    } else {
        timeMoveDown = 120
    }
    timerId = setInterval(moveDown,timeMoveDown)
}


function gameOver() {
    if(currentShape.some(squareIndex =>
        $gridSquares[squareIndex + currentPosition].classList.contains("filled")
    )) {
        if  (timerId){
            updateScore(-30)
        clearInterval(timerId)
        timerId = null
        }
        timerId = null
        clearInterval(timerId)
        timerId = null
        $startButton.disabled = true
        $score.innerHTML += "<br></br>" + "GAME OVER"
    }
}
document.addEventListener("keydown", controlKey)
function controlKey(event){
    if(timerId){
    if (event.key == "ArrowLeft"){
        moveLeft()
    } else if (event.key =="ArrowRight"){
        moveRight()
    }else if(event.key =="ArrowDown"){
        moveDownArrow()
    }else if (event.key =="ArrowUp" || "x"){
        rotate()
    }
    }
}