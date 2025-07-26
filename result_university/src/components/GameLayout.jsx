import Information from './Information'
import Field from "./Field.jsx";
import PropTypes from 'prop-types';

function GameLayout({
						field,
						currentPlayer,
						isGameEnded,
						isDraw,
						handleCellClick,
						handleResetButton
					}) {
	return (
		<div className="game-card">
			<header className="game-header">
				<h1 className="game-title">Крестики-Нолики</h1>
			</header>

			<main className="game-content">
				<Information
					currentPlayer={currentPlayer}
					isGameEnded={isGameEnded}
					isDraw={isDraw}
				/>

				<Field
					field={field}
					onClick={handleCellClick}
					isGameEnded={isGameEnded}
				/>

				<button className={`reset-button ${isGameEnded ? 'pulse' : ''}`} onClick={handleResetButton}>Начать
					заново
				</button>
			</main>
		</div>
	)
}

GameLayout.propTypes = {
	field: PropTypes.arrayOf(PropTypes.string).isRequired,
	currentPlayer: PropTypes.string.isRequired,
	isGameEnded: PropTypes.bool.isRequired,
	isDraw: PropTypes.bool.isRequired,
	handleCellClick: PropTypes.func.isRequired,
	handleResetButton: PropTypes.func.isRequired
};

export default GameLayout;
