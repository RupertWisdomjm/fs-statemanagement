import { useAnecdotes } from "../store";
import { useEffect, useState } from "react";

const Notification = () => {
	const { notification } = useAnecdotes();
	const [show, setShow] = useState(false);
	const style = {
		border: "solid",
		padding: 10,
		borderWidth: 1,
		marginBottom: 10
	};

	useEffect(() => {
		if (!notification) setShow(false);
		else setShow(true);
	}, [notification]);

	if (!show) return null;
	return (
		<div style={style} data-testid="notification">
			{notification}
		</div>
	);
};

export default Notification;
