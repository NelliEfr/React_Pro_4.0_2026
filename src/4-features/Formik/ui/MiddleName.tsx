import { Checkbox, FormControlLabel, TextField } from '@mui/material';

export const MiddleName = () => (
    <>
        <FormControlLabel control={<Checkbox name="isMiddleNameRequired" />} label="Отчество" />
        <TextField name="middleName" label="Отчество" variant="outlined" fullWidth sx={{ mb: 2 }} />
    </>
);
