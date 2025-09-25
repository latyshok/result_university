const emailIcon = (
	<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5"
		 stroke="currentColor" className="w-5 h-5">
		<path strokeLinecap="round" strokeLinejoin="round"
			  d="M21.75 7.5l-9.75 7.5L2.25 7.5m19.5 0v9a2.25 2.25 0 0 1-2.25 2.25H4.5A2.25 2.25 0 0 1 2.25 16.5v-9A2.25 2.25 0 0 1 4.5 5.25h15A2.25 2.25 0 0 1 21.75 7.5Z"/>
	</svg>
)

function getIconByType(type) {
	switch (type) {
		case 'email':
			return emailIcon
		default:
			return null
	}
}

export default function Input({label, type, name, value, onChange, placeholder, error}) {
	return (
		<div>
			<label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
			<div className="relative">
				<input
					id={name}
					onChange={onChange}
					value={value}
					type={type}
					name={name}
					placeholder={placeholder}
					className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
				/>
				<div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-400">
					{getIconByType(type)}
				</div>
			</div>
			{error && (
				<p className="mt-1 text-xs text-red-600">{error}</p>
			)}

		</div>
	)
}
