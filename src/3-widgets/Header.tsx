import { AppBar, Box, Link, Toolbar, Typography } from '@mui/material';

export const Header = () => {
    return (
        <AppBar
            position="static"
            color="default"
            elevation={0}
            sx={{ borderBottom: (theme) => `1px solid ${theme.palette.divider}` }}
        >
            <Toolbar>
                <Link href={'/'} variant="button">
                    <Typography variant="h6" component="h6">
                        Home
                    </Typography>
                </Link>

                <Box component="nav" sx={{ ml: 'auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                    <Link href="/click-statistics" sx={{ mx: 1 }}>
                        Statistics
                    </Link>
                    <Link href="/previous-value" sx={{ mx: 1 }}>
                        PrevValue
                    </Link>
                    <Link href="/dom-interaction" sx={{ mx: 1 }}>
                        DOM
                    </Link>
                    <Link href="/throttle" sx={{ mx: 1 }}>
                        useThrottle
                    </Link>
                    <Link href="/websocket" sx={{ mx: 1 }}>
                        WebSocket
                    </Link>
                </Box>
            </Toolbar>
        </AppBar>
    );
};
