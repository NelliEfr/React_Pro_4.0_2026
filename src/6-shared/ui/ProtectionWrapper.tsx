import { Box, CircularProgress } from '@mui/material';
import type { PropsWithChildren } from 'react';
import { Navigate } from 'react-router';
import type { UseAuthStrategy } from '6-shared/model/auth';

interface Props {
    useAuthStrategy: UseAuthStrategy;
}

export const ProtectionWrapper = ({ children, useAuthStrategy }: PropsWithChildren<Props>) => {
    const { isAuthenticated, isReady } = useAuthStrategy();

    if (!isReady) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                <CircularProgress aria-label="Loading…" />
            </Box>
        );
    }

    if (!isAuthenticated) {
        return (
            <Navigate
                to={'/signIn'}
                state={{
                    from: `${location.pathname}${location.search}${location.hash}`,
                }}
                replace
            />
        );
    }

    return children;
};
