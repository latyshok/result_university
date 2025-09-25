import {useRef, useMemo} from 'react'
import Input from './components/Input.jsx'
import useStore from "./utils/useStore.js";

const initialState = {
	email: '',
	password: '',
	confirm_password: '',
}

const fieldRules = {
	email: [
		{
			'type': 'regExp',
			'pattern': /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
			'message': 'Неверный формат email'
		},
		{'type': 'minLength', 'value': 3, 'message': 'Неверный email. Должно быть не меньше 3 символов'},
		{'type': 'maxLength', 'value': 20, 'message': 'Неверный email. Должно быть не больше 20 символов'},
	],
	password: [
		{'type': 'minLength', 'value': 6, 'message': 'Пароль должен быть не короче 6 символов'},
		{'type': 'maxLength', 'value': 64, 'message': 'Пароль слишком длинный'},
	],
	confirm_password: [
		{'type': 'matchesField', 'field': 'password', 'message': 'Пароли не совпадают'},
	],
}

function App() {
	const {getState, updateState, resetState} = useStore(initialState);
	const currentState = getState();
	const {email, password, confirm_password} = currentState;
	const {getState: getErrors, updateState: setError} = useStore({});
	const errors = getErrors();

	const submitButtonRef = useRef(null);

	const hasErrors = useMemo(
		() => Object.values(errors).some(v => typeof v !== 'undefined'),
		[errors]
	);

	const allFilled = useMemo(
		() => Object.keys(initialState).every(key => (currentState[key] || '').length > 0),
		[currentState]
	);

	function validateField({target}) {
		const name = target.name;
		const value = target.value;
		// Сохраняем новое значение поля
		updateState(name, value);

		// Правила могут отсутствовать для некоторых полей
		const rules = fieldRules[name] || [];

		let firstErrorMessage = undefined;
		for (const r of rules) {
			switch (r.type) {
				case 'regExp':
					if (!r.pattern.test(value)) {
						firstErrorMessage = firstErrorMessage || r.message;
					}
					break;
				case 'minLength':
					if (value.length < r.value) {
						firstErrorMessage = firstErrorMessage || r.message;
					}
					break;
				case 'maxLength':
					if (value.length > r.value) {
						firstErrorMessage = firstErrorMessage || r.message;
					}
					break;
				case 'matchesField': {
					const otherValue = getState()[r.field];
					if (value !== otherValue) {
						firstErrorMessage = firstErrorMessage || r.message;
					}
					break;
				}
				default:
					// неизвестный тип правила — пропускаем
					break;
			}
		}

		// Устанавливаем ошибку один раз — первое найденное сообщение или undefined
		setError(name, firstErrorMessage);

		// Дополнительно: при изменении пароля пере-валидируем поле подтверждения,
		// чтобы ошибка/успех отражались сразу без необходимости трогать подтверждение
		if (name === 'password') {
			const confirmValue = getState().confirm_password;
			if ((confirmValue || '').length > 0) {
				setError('confirm_password', confirmValue !== value ? 'Пароли не совпадают' : undefined);
			}
		}
	}

	function onSubmit(event) {
		event.preventDefault()
		console.log(getState())
		resetState()
		if (submitButtonRef.current) {
			submitButtonRef.current.focus()
		}
	}

	return (
		<div
			className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center px-4 py-10">
			<div className="w-full max-w-md">
				<div className="bg-white/90 backdrop-blur shadow-xl rounded-2xl p-8 border border-indigo-100">
					<div className="text-center mb-6">
						<div
							className="mx-auto h-12 w-12 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center mb-3">
							<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"
								 className="w-6 h-6">
								<path fillRule="evenodd"
									  d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.75 20.1a8.25 8.25 0 0 1 16.5 0 .9.9 0 0 1-.9.9H4.65a.9.9 0 0 1-.9-.9Z"
									  clipRule="evenodd"/>
							</svg>
						</div>
						<h1 className="text-2xl font-bold text-gray-900">Регистрация</h1>
						<p className="text-gray-500 text-sm mt-1">Создайте аккаунт, чтобы продолжить</p>
					</div>

					<form className="space-y-4" onSubmit={onSubmit}>
						<Input
							label="Email"
							type="email"
							name="email"
							value={email}
							placeholder={"you@example.com"}
							onChange={validateField}
							error={errors?.email}
						/>

						<Input
							label="Пароль"
							type="password"
							name="password"
							value={password}
							onChange={validateField}
							placeholder="••••••••"
							error={errors?.password}
						/>

						<Input
							label="Подтвердите пароль"
							type="password"
							name="confirm_password"
							value={confirm_password}
							onChange={validateField}
							placeholder="••••••••"
							error={errors?.confirm_password}
						/>

						<button ref={submitButtonRef} type="submit" disabled={hasErrors || !allFilled}
								className="w-full inline-flex items-center justify-center rounded-xl bg-indigo-600 text-white font-medium py-3 shadow-lg shadow-indigo-600/20 transition
										 hover:bg-indigo-700 active:bg-indigo-800 cursor-pointer
										 disabled:bg-gray-300 disabled:text-gray-500 disabled:shadow-none disabled:cursor-not-allowed disabled:hover:bg-gray-300 disabled:active:bg-gray-300">
							Зарегистрироваться
						</button>

					</form>
				</div>
			</div>
		</div>
	);
}

export default App;
