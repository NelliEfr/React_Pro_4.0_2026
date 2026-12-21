import { useLayoutEffect } from 'react';
import { useNavigate } from 'react-router';
import { useAuthContext } from '6-shared/model/authContext';

export const SignOut = () => {
    const { logout } = useAuthContext();
    const navigate = useNavigate();

    useLayoutEffect(() => {
        logout();
        navigate('/');
    }, [logout, navigate]);

    return null;
};
