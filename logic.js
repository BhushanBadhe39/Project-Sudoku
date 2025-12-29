// const apiUrl = "https://sugoku.onrender.com";

// let puzzle;
// let solution;
// async function getSudokuStrings() {
//   // 1️⃣ Get starting board
//   const puzzleRes = await fetch(`${apiUrl}/board?difficulty=easy`);
//   const puzzleData = await puzzleRes.json();
//   const startingBoard = puzzleData.board;

//   // 2️⃣ Get solution
//   const solveRes = await fetch(`${apiUrl}/solve`, {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/x-www-form-urlencoded"
//     },
//     body: encodeBoard(startingBoard)
//   });

//   const solutionData = await solveRes.json();
//   const solutionBoard = solutionData.solution;

//   // 3️⃣ Convert both to string format
//   const startingString = boardToString(startingBoard);
//   const solutionString = boardToString(solutionBoard);

//   console.log("Starting Puzzle String:");
//   console.log(startingString);

//   console.log("Solution String:");
//   console.log(solutionString);

  
//   puzzle = startingBoard;
//   solution=solutionBoard;
// }

// function encodeBoard(board) {
//   return board
//     .map(row => row.map(cell => `num=${cell}`).join("&"))
//     .join("&");
// }

// function boardToString(board) {
//   return board.flat().join("");
// }


// getSudokuStrings();

//  **************************************************************************************

const puzzle="076003900392170400010960037930000000200300705604700290060209100000807002720604009";
const solution= "876543921392178456415962837937425618281396745654781293568239174149857362723614589";
let solved = 0;

//  **************************************************************************************
// const apiUrl = "https://you-do-sudoku-api.vercel.app/api";

// async function createGame() {
//     const response = await fetch(apiUrl);
//     const data = await response.json();
//     const puzzle = data.puzzle;
//     const solution = data.solution;
// }
// createGame();

//Creating number tiles
for(let i=1; i<=9; i++){
    const tile = document.createElement("div");
    tile.classList.add("tile");
    tile.innerText = i;
    document.getElementById("numbers").appendChild(tile);
}


//creating puzzle
const puzzlegrid = [];
const solutiongrid = [];
for(let row=0;row<9;row++){
    let temp = [];
    let temp2 = [];
    for(let col=0;col<9;col++){
        temp.push(puzzle[row*9+col]);
        temp2.push(solution[row*9+col]);
    }
    puzzlegrid.push(temp);
    solutiongrid.push(temp2);
}
console.log(puzzlegrid);
console.log(solutiongrid);

//creating board tiles
for(let row=0; row<9; row++){
    for(let col=0; col<9; col++){
        const tile = document.createElement("div");
        tile.classList.add("tile");
        tile.id = row.toString() + "-" + col.toString();
        if(puzzlegrid[row][col]!=0){
            tile.innerText = puzzlegrid[row][col];
            tile.classList.add("lockedTile");
            solved++;
        }else{
            tile.innerText = " ";
            tile.classList.add("inputTile");
        }
        document.getElementById("board").appendChild(tile);
    }
}
console.log(solved);

//Error counter
let error = document.getElementById("error");
error.innerHTML=0;


//input system
let selectedNum = null;
let numberedTiles = document.querySelectorAll("#numbers .tile");
numberedTiles.forEach(num=>{
    num.addEventListener("click",()=>{
        //remove selected class from other number tiles
        numberedTiles.forEach(n=>{
            n.classList.remove("selectedTile");
        })
        selectedNum = num.innerText;
        num.classList.add("selectedTile");
    })
})


let boardTiles = document.querySelectorAll("#board .tile");
boardTiles.forEach(tile=>{
    tile.addEventListener("click",()=>{
        if(!tile.classList.contains("lockedTile") && selectedNum!=null){
            let coordinates = tile.id.split("");
            // console.log(coordinates[0]);
            
            if(selectedNum == solutiongrid[coordinates[0]][coordinates[2]]){
                tile.innerHTML = selectedNum;
                tile.classList.add("correctTile");
                tile.classList.remove("inputTile");
                solved++;
                console.log(solved);
                
            }else{
                error.innerHTML++;
                tile.classList.add("wrongTile");
                setTimeout(()=>{
                    tile.classList.remove("wrongTile");
                },300)
            }
        }
        
    })
})

if(solved==81){
    alert("Congratulations! You solved the puzzle!");
    window.location.reload();
}