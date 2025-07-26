import FieldLayout from "./FieldLayout.jsx";
import PropTypes from 'prop-types';

export default function Field({field, isGameEnded, onClick}) {
	return (
		<FieldLayout field={field} onClick={onClick} isGameEnded={isGameEnded}></FieldLayout>
	)
}

Field.propTypes = {
	field: PropTypes.arrayOf(PropTypes.string).isRequired,
	isGameEnded: PropTypes.bool.isRequired,
	onClick: PropTypes.func.isRequired
};
