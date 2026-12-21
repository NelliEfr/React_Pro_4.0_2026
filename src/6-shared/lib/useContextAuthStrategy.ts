import { useEffect, useState } from 'react';
import type { UseAuthStrategy } from '../model/auth';
import { useAuthContext } from '../model/authContext';

export const useContextAuthStrategy: UseAuthStrategy = () => {
    const [state, setState] = useState(false);

    useEffect(() => {
        const timeoutId = setTimeout(() => setState(true), 5e3);

        return () => clearTimeout(timeoutId);
    }, []);

    const { accessToken } = useAuthContext();

    return {
        isAuthenticated: !!accessToken,
        isReady: state,
    };
};
