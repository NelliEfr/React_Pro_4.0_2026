import { Box, TextField, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { useThrottle } from '@/6-shared/lib/useThrottle';

export const Throttle = () => {
    const [value, setValue] = useState('');

    const throttleValue = useThrottle(value, 1000);

    useEffect(() => {
        console.log({ throttleValue });
    }, [throttleValue]);

    return (
        <Box>
            <Typography variant="h3" align="center" sx={{ mb: 6 }}>
                Ограничение частоты обновлений (useThrottle)
            </Typography>

            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                <TextField
                    sx={{ mb: 4 }}
                    id="outlined-basic"
                    label="Текст"
                    variant="outlined"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                />
            </Box>

            <Typography variant="body2" align="center" sx={{ mb: 2 }}>
                Value length: {value.length}
            </Typography>

            <Typography variant="body2" align="center" sx={{ mb: 6 }}>
                Throttled value: {throttleValue}
            </Typography>
        </Box>
    );
};
