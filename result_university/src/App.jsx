import {useState} from "react";
import styles from "./app.module.css";

const DIGITS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
const METHODS = {
	'+': (a, b) => +a + +b,
	'-': (a, b) => +a - +b,
};

function App() {
	const [isResult, setIsResult] = useState(false);
	const [operand1, setOperand1] = useState('');
	const [operand2, setOperand2] = useState('');
	const [operator, setOperator] = useState('');
	const [result, setResult] = useState('');

	const display = isResult
		? result
		: `${operand1}${operator}${operand2}`

	const onDigitClick = (digit) => {
		if (isResult) {
			setIsResult(false);
			setOperand1(result + digit);
			setOperator('');
			setOperand2('');
			setResult('');
			return;
		}

		if (operator) {
			setOperand2((prev) => prev + digit);
		} else {
			setOperand1((prev) => prev + digit);
		}
	};

	const onOperatorClick = (nextOperator) => {
		if (isResult) {
			setIsResult(false);
			setOperand1(result);
			setOperator(nextOperator);
			setOperand2('');
			setResult('');
			return;
		}
		setOperator(nextOperator);
	};


	const onEqualClick = () => {
		if (operand1 && operand2 && operator) {
			const value = String(METHODS[operator](operand1, operand2));
			setResult(value);
			setIsResult(true);
		}
	};

	const onResetClick = () => {
		setOperand1('');
		setOperand2('');
		setOperator('');
		setResult('');
		setIsResult(false);
	};

	return (
		<div className={styles.container}>
			<h1 className={`${styles.text_center} ${styles.color_white}`}>Калькулятор</h1>
			<div className={styles.calculator}>
				<div className={styles.display}>
					<span className={`${styles['display-value']} ${isResult ? styles.result : ''}`}>
						{display || 0}
					</span>
				</div>
				<div className={styles['control-panel']}>
					<div className={styles.digits}>
						{DIGITS.map((digit, index) => (
							<button key={index}
									onClick={() => onDigitClick(digit)}
									className={`${styles['calc-button']} ${styles.digit}`}>
								{digit}
							</button>
						))}
					</div>
					<div className={styles.operators}>
						<button onClick={onResetClick} className={`${styles['calc-button']} ${styles.reset}`}>C</button>
						<button onClick={() => onOperatorClick('+')}
								className={`${styles['calc-button']} ${styles.operator}`}>+
						</button>
						<button onClick={() => onOperatorClick('-')}
								className={`${styles['calc-button']} ${styles.operator}`}>-
						</button>
						<button onClick={onEqualClick} className={`${styles['calc-button']} ${styles.operator}`}>=
						</button>
					</div>
				</div>
			</div>
		</div>
	)
}

export default App;
