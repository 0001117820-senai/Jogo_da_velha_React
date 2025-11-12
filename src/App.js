// Importa o React e o Hook 'useState'
import React, { useState } from 'react';
import './App.css';
// Componente Quadrado (Square)
function Square({ value, onSquareClick }) {
  return (
    <button className="square" onClick={onSquareClick}>
      {value}
    </button>
  );
}

// Componente Tabuleiro (Board)
function Board({ xIsNext, squares, onPlay }) {
  // Função que é chamada quando um quadrado é clicado
  function handleClick(i) {
    // Se o quadrado já foi preenchido ou se já há um vencedor, não faz nada
    if (squares[i] || calculateWinner(squares)) {
      return;
    }

    // Cria uma cópia do array de quadrados
    const nextSquares = squares.slice();
    
    // Preenche o quadrado com 'X' ou 'O'
    if (xIsNext) {
      nextSquares[i] = 'X';
    } else {
      nextSquares[i] = 'O';
    }
    
    // Chama a função onPlay para atualizar o estado do jogo (que está no componente Game)
    onPlay(nextSquares);
  }

  // Verifica o vencedor ou o próximo jogador
  const winner = calculateWinner(squares);
  let status;
  if (winner) {
    status = 'Vencedor: ' + winner;
  } else {
    status = 'Próximo jogador: ' + (xIsNext ? 'X' : 'O');
  }

  // O JSX do Tabuleiro
  return (
    // <> (Fragment) é usado para agrupar elementos
    <>
      <div className="status">{status}</div>
      <div className="board-row">
        <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
        <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
        <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
      </div>
      <div className="board-row">
        <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
        <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
        <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
      </div>
      <div className="board-row">
        <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
        <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
        <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
      </div>
    </>
  );
}

// Componente Jogo (Game) - O componente principal
// Este é o componente "pai" que guarda todo o estado (a memória) do jogo
export default function Game() {
  // --- ESTADO (STATE) ---
  // Estado para o histórico de jogadas
  // Começa com um Array (o histórico) que tem um item dentro (o tabuleiro inicial vazio)
  const [history, setHistory] = useState([Array(9).fill(null)]);
  
  // Estado para saber em qual "passo" do histórico nós estamos
  const [currentMove, setCurrentMove] = useState(0);
  
  // Define de quem é a vez baseado no número da jogada (par é 'X', ímpar é 'O')
  const xIsNext = currentMove % 2 === 0;
  
  // Pega o estado ATUAL do tabuleiro (o último item do histórico que estamos vendo)
  const currentSquares = history[currentMove];

  // --- FUNÇÕES ---

  // Função chamada quando uma jogada é feita (vem do Board)
  function handlePlay(nextSquares) {
    // Cria um novo array de histórico baseado no histórico antigo, 
    // mas "cortando" qualquer futuro alternativo se voltamos no tempo
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    
    // Atualiza o estado com o novo histórico
    setHistory(nextHistory);
    
    // Aponta o estado para a jogada mais recente que acabamos de adicionar
    setCurrentMove(nextHistory.length - 1);
  }

  // Função para "pular" para uma jogada anterior no histórico
  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }

  // Mapeia o histórico de jogadas para criar a lista de botões
  const moves = history.map((squares, move) => {
    let description;
    if (move > 0) {
      description = 'Ir para a jogada #' + move;
    } else {
      description = 'Ir para o início do jogo';
    }

    return (
      <li key={move}>
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    );
  });

  // --- RENDERIZAÇÃO ---
  return (
    <div className="game">
      <div className="game-board">
        {/* Passa os dados necessários para o componente Board */}
        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
      </div>
      <div className="game-info">
        <h2>Histórico</h2>
        <ol>{moves}</ol>
      </div>
    </div>
  );
}

// --- Função Auxiliar (Helper) ---
// Esta função verifica se há um vencedor
function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}
