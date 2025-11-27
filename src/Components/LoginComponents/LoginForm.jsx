// components/LoginComponents/LoginForm.jsx
import React, { useState } from 'react';
import InputField from './InputField';
import { Mail, Lock } from 'lucide-react';

const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = () => {
    console.log('Login attempt:', { email, password });
  };

  return (
    <>
      <InputField
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        icon={Mail}
      />

      <InputField
        type={showPassword ? "text" : "password"}
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        icon={Lock}
        isPassword={true}
        showPassword={showPassword}
        onTogglePassword={() => setShowPassword(!showPassword)}
      />


      <button onClick={handleSubmit} className="login-button">
        Get Started
      </button>

      <div className="separator">
        Or sign in with
      </div>
    </>
  );
};

export default LoginForm;