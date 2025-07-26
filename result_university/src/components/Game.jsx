import {useState} from "react";
import GameLayout from "./GameLayout";

const WIN_PATTERNS = [
	[0, 1, 2], [3, 4, 5], [6, 7, 8], // Варианты побед по горизонтали
	[0, 3, 6], [1, 4, 7], [2, 5, 8], // Варианты побед по вертикали
	[0, 4, 8], [2, 4, 6] // Варианты побед по диагонали
];

const SYMBOL_X = 'X'
const SYMBOL_O = 'O'

export default function Game() {
	const [field, setField] = useState(['', '', '', '', '', '', '', '', ''])
	const [currentPlayer, setCurrentPlayer] = useState(SYMBOL_X)
	const [isGameEnded, setIsGameEnded] = useState(false)
	const [isDraw, setIsDraw] = useState(false)

	function handleCellClick(key) {
		const fieldCopy = [...field];
		fieldCopy[key] = currentPlayer;

		const isFullField = fieldCopy.every((cell) => Boolean(cell));
		let isGameEnded = false
		let winner = null;

		outerLoop: for (let symbol of [SYMBOL_X, SYMBOL_O]) {
			for (let pattern of WIN_PATTERNS) {
				if (pattern.every((index) => fieldCopy[index] === symbol)) {
					isGameEnded = true;
					winner = symbol;
					break outerLoop;
				}
			}
		}

		if (isGameEnded) {
			if (winner) {
				setCurrentPlayer(winner);
			} else if (isFullField) {
				setIsDraw(true);
			}
			setIsGameEnded(true);
		} else {
			setCurrentPlayer(currentPlayer === SYMBOL_X ? SYMBOL_O : SYMBOL_X);
		}

		setField(fieldCopy);
	}

	function handleResetButton() {
		setCurrentPlayer(SYMBOL_X);
		setField(['', '', '', '', '', '', '', '', '']);
		setIsGameEnded(false);
		setIsDraw(false);
	}

	return (
		<GameLayout
			field={field}
			currentPlayer={currentPlayer}
			isGameEnded={isGameEnded}
			isDraw={isDraw}

			handleCellClick={handleCellClick}
			handleResetButton={handleResetButton}
		/>
	)
}
