import React from 'react';
import Welcome from './Welcome.jsx';

const Greetingcomponents = () => {
	return (
		<div>
			<h1>Student Dashboard</h1>
			<Welcome name="Deepak" />
			<Welcome name="Ramesh" />
			<Welcome name="Ganesh" />
			<Welcome name="Rajesh" />
			<Welcome name="John" />
		</div>
	);
};

export default Greetingcomponents;
