import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

const Layout = () => {
    return (
        <div className="layout">
            <Navbar />
            <main>
                <Outlet />
            </main>
            <footer style={{ padding: '2rem', textAlign: 'center', background: '#050505', color: '#666', fontSize: '0.8rem' }}>
                <p>&copy; {new Date().getFullYear()} VEDHA RACING. ALL RIGHTS RESERVED.</p>
            </footer>
        </div>
    );
};

export default Layout;
