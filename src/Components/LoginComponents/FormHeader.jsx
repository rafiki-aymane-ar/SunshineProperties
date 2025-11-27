// Components/LoginComponents/FormHeader.jsx
import React from 'react';
import { LogIn } from 'lucide-react';

const FormHeader = () => {
  return (
    <div className="login-header">
      <div className="login-icon">
        <LogIn size={36} />
      </div>
      <h2 className="login-title">Sign in with email</h2>
      <p className="login-subtitle">
        Make a new doc to bring your words, data,
        <br />
        and teams together. For free
      </p>
    </div>
  );
};

export default FormHeader;