import React, { useState } from "react";
import "./App.css";
import rockImg from "./assets/rock.png";
import paperImg from "./assets/paper.png";
import scissorsImg from "./assets/scissors.png";

const choicesList = [
  { name: "rock", img: rockImg },
  { name: "paper", img: paperImg },
  { name: "scissors", img: scissorsImg },
];

function App() {
  const [userScore, setUserScore] = useState(0);
  const [compScore, setCompScore] = useState(0);
  const [message, setMessage] = useState("Play your move");

  const playGame = (userChoice) => {
    const compChoice = choicesList[Math.floor(Math.random() * 3)].name;

    if (userChoice === compChoice) {
      setMessage("It's a draw!");
      return;
    }

    const win =
      (userChoice === "rock" && compChoice === "scissors") ||
      (userChoice === "paper" && compChoice === "rock") ||
      (userChoice === "scissors" && compChoice === "paper");

    if (win) {
      setUserScore(userScore + 1);
      setMessage(`You win! ${userChoice} beats ${compChoice}`);
    } else {
      setCompScore(compScore + 1);
      setMessage(`You lose! ${compChoice} beats ${userChoice}`);
    }
  };

  const restartGame = () => {
    setUserScore(0);
    setCompScore(0);
    setMessage("Play your move");
  };

  const toggleTheme = () => {
    document.body.classList.toggle("dark");
  };

  return (
    <div className="app">
      <h1>Rock Paper Scissors</h1>
      <button id="themeToggle" onClick={toggleTheme}>
        Toggle Theme
      </button>

      <div className="choices">
        {choicesList.map((c) => (
          <div key={c.name} className="choice" onClick={() => playGame(c.name)}>
            <img src={c.img} alt={c.name} />
          </div>
        ))}
      </div>

      <div className="score-board">
        <div>
          <p>{userScore}</p>
          <p>You</p>
        </div>
        <div>
          <p>{compScore}</p>
          <p>Computer</p>
        </div>
      </div>

      <div className="msg">{message}</div>
      <button className="restart-btn" onClick={restartGame}>
        Restart Game
      </button>
    </div>
  );
}

export default App;
