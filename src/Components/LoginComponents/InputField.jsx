// components/LoginComponents/InputField.jsx
import React from 'react';
import { Eye, EyeOff } from 'lucide-react';

const InputField = ({ 
  type, 
  placeholder, 
  value, 
  onChange, 
  icon: Icon,
  showPassword,
  onTogglePassword,
  isPassword = false 
}) => {
  return (
    <div className="input-container">
      <div className="input-wrapper">
        <span className="input-icon">
          <Icon size={20} />
        </span>
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className="login-input"
        />
        {isPassword && (
          <button
            type="button"
            onClick={onTogglePassword}
            className="password-toggle"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        )}
      </div>
    </div>
  );
};

export default InputField;