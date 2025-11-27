// Login.jsx
import LoginForm from '../Components/LoginComponents/LoginForm';
import SocialButtons from '../Components/LoginComponents/SocialButtons';
import FormHeader from '../Components/LoginComponents/FormHeader';
import '../styles/Login.css';

export default function Login() {
   


  return (
    
      <div className="login-card">
        <FormHeader />
        <LoginForm />
        <SocialButtons />
      </div>
    
  );
}