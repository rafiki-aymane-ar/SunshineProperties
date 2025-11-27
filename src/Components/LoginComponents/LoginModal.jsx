// Components/LoginComponents/LoginModal.jsx
import React from 'react';
import LoginForm from './LoginForm';
import SocialButtons from './SocialButtons'; // Corrigé le nom
import FormHeader from './FormHeader';
import '../../styles/Login.css'; // Chemin corrigé

const LoginModal = ({ onClose }) => { // Syntaxe corrigée
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="login-modal">
        <button className="close-button" onClick={onClose}>×</button>
        <div className="login-card">
          <FormHeader /> {/* Majuscule */}
          <LoginForm /> {/* Majuscule */}
          <SocialButtons /> {/* Majuscule et nom corrigé */}
        </div>
      </div>
    </div>
  );
};

export default LoginModal; // Nom corrigé