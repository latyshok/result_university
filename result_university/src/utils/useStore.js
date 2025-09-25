import {useState} from "react";

const useStore = (initialState) => {
	const [state, setState] = useState(initialState);

	return {
		getState: () => state,
		updateState: (fieldName, newValue) => {
			setState(prev => ({...prev, [fieldName]: newValue}));
		},
		resetState() {
			setState(initialState);
		}
	};
};

export default useStore;
