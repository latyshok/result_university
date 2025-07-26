import PropTypes from 'prop-types';

export default function InformationLayout({text, resultClass}) {
	return (
		<div className={`info-panel ${resultClass}`}>
			<p className="game-status">{text}</p>
		</div>
	)
}

InformationLayout.propTypes = {
	text: PropTypes.string.isRequired,
	resultClass: PropTypes.string
};
