import { useAnecdotes } from "../store";

const Notification = () => {
	const { notification } = useAnecdotes();
	const style = {
		border: "solid",
		padding: 10,
		borderWidth: 1,
		marginBottom: 10
	};

	if (!notification) return null;
	return (
		<div style={style} data-testid="notification">
			{notification}
		</div>
	);
};

export default Notification;
