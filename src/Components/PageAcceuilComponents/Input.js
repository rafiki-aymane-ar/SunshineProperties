import React from 'react';

const Input = ({ label, value, onChange, ...props }) => (
  <div className="input-group">
    {label && <label>{label}</label>}
    <input 
      type="text" 
      value={value}
      onChange={onChange}
      {...props}
    />
  </div>
);

export default Input;