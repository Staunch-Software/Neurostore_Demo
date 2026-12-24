import { useContext, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ShopContext } from './context/ShopContext';

// Product inquiry / quote requests need a logged-in customer.
// requireLogin(action) runs `action` when logged in; otherwise it sends the visitor to the
// login page and brings them back to the same page afterwards.
export default function useLoginGate() {
    const { user } = useContext(ShopContext);
    const navigate = useNavigate();
    const location = useLocation();

    const requireLogin = useCallback((action) => {
        if (user) { action(); return true; }
        navigate('/login', { state: { from: location.pathname + location.search } });
        return false;
    }, [user, navigate, location.pathname, location.search]);

    return { user, requireLogin };
}
