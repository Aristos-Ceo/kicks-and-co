import DemoSignIn from './demo-sign-in';
import Image from 'next/image';
import AuthForm from './auth-form';

export default function AuthPage({ mode }: { mode: 'login' | 'register' | 'forgot' }) {
  const content = {
    login: { eyebrow: 'KICKS AND CO. MEMBERS / 001', title: <>YOUR ROTATION.<br /><em>YOUR SPACE.</em></>, copy: 'Welcome back. Your saved pairs, orders and account details are right where you left them.' },
    register: { eyebrow: 'JOIN THE KICKS AND CO. MEMBERS', title: <>A NEW FORM.<br /><em>STARTS HERE.</em></>, copy: 'Create your account to keep your rotation close and your next discovery within reach.' },
    forgot: { eyebrow: 'ACCOUNT ACCESS / RESET', title: <>FIND YOUR WAY<br /><em>BACK IN.</em></>, copy: 'Enter the email address linked to your account and we will send a password reset link.' },
  }[mode];

  return <main className={`auth-page-layout auth-page-${mode}`}>
    <div className="auth-story-panel"><Image src="/assets/Interactive hero/3.png" alt="Kicks and Co. featured sneaker" fill priority sizes="(max-width:800px) 100vw, 50vw"/><div className="auth-story-overlay"/><div className="auth-story-copy"><span className="eyebrow">{content.eyebrow}</span><h2>{content.title}</h2><p>{content.copy}</p><span className="auth-story-foot">KICKS AND CO. / FIND YOUR NEXT FORM.</span></div><span className="auth-story-index">OF / 001</span></div>
    <AuthForm mode={mode} /><DemoSignIn />
  </main>;
}
