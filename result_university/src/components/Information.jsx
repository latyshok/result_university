import InformationLayout from "./InformationLayout.jsx";
import PropTypes from 'prop-types';

export default function Information({currentPlayer, isGameEnded, isDraw}) {
	let text;
	let resultClass = '';

	if (isDraw) {
		text = '🤝 Ничья! 🤝'
		resultClass = 'draw';
	} else if (isGameEnded) {
		text = `Победа ${currentPlayer}! 🎉`
		resultClass = 'winner';
	} else {
		text = `Ходит: ${currentPlayer}`
	}

	return (
		<InformationLayout text={text} resultClass={resultClass}/>
	)
}

Information.propTypes = {
	currentPlayer: PropTypes.string.isRequired,
	isGameEnded: PropTypes.bool.isRequired,
	isDraw: PropTypes.bool.isRequired
};
