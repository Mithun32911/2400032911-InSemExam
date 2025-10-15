import React from 'react';

// Functional component that receives 'name' as a prop
const Welcome = ({ name }) => {
  return (
    <div className="welcome-card">
      <h2 className="welcome-title">Welcome {name}!</h2>
    </div>
  );
};

export default Welcome;
