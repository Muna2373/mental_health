import { GiYinYang } from "react-icons/gi";

export default function SplashScreen() {
    return (
        <div className="splash-screen">
            <div style={{ fontSize: '200px', marginBottom: '0px' }}> <GiYinYang/></div>
            <h1>Take a deep breath...</h1>
            <p style={{ color: 'var(--text-muted)', marginBottom: '40px' }}>Let it go into the void.</p>
        </div>
    );
}