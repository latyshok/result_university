import PropTypes from 'prop-types';

export default function FieldLayout({field, onClick, isGameEnded}) {
	return (
		<div className="game-board">
			{field.map((value, key) => (
				<button disabled={Boolean(value) || isGameEnded} key={key} className={`cell ${value.toLowerCase()}-cell`} onClick={() => onClick(key)}>{value}</button>
			))}
		</div>
	)
}

FieldLayout.propTypes = {
	field: PropTypes.arrayOf(PropTypes.string).isRequired,
	onClick: PropTypes.func.isRequired,
	isGameEnded: PropTypes.bool.isRequired
};
