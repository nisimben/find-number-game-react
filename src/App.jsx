import { useEffect, useState } from "react";
import { useLocalStorageState } from "./useLocalStorage";
import "./App.css";



export default function App() {
const [secretIndex, setSecret] = useState(() => Math.floor(Math.random() * 100)+1);
const [board, setBoard] = useState(Array.from({ length: 100 }, (_, i) => ({ id: i+1, className: "cell" })));

function startNewGame(){
  setSecret(Math.floor(Math.random() * 100)+1);
  setBoard(Array.from({ length: 100 }, (_, i) => ({ id: i+1, className: "cell" })));
}
const handleClick = (id) => {
  
  setBoard(
    board.map((cell) =>

      cell.id === id ? 
      { ...cell,className: cell.id === secretIndex ? "cell secret" : " cell revealed" }: cell
        
    )
  );
};
  return (
   <>
  <p className="title">FIND THE SECRET</p>

  <div className="board">
    {board.map((cell) => (
      <div
        key={cell.id}
        className={cell.className}
        onClick={() => handleClick(cell.id)}
      />
    ))}
  </div>

  <div className="controls">
    <div>Secret: {secretIndex}</div>
    <button onClick={startNewGame}>New Game</button>
  </div>
</>
  );
}