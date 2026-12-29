import { setQuery } from "../store";

const Filter = () => {
	const handleChange = (e) => {
		const query = String(e.target.value ?? "")
			.trim()
			.toLocaleLowerCase();
		setQuery(query);
	};

	return (
		<div>
			filter <input type="text" onChange={handleChange} />
		</div>
	);
};

export default Filter;
