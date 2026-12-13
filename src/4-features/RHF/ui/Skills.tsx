import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import { Box, Button, IconButton, TextField } from '@mui/material';

export const Skills = () => (
    <>
        <Box sx={{ display: 'flex', mb: 2, alignItems: 'flex-start' }}>
            <TextField name="skills.0.value" label="Навык 1" variant="outlined" fullWidth />
            <IconButton
                type="button"
                aria-label="Удалить навык"
                sx={{ ml: 2, mt: '12px' }}
                color="error"
                size="small"
                disabled
            >
                <DeleteIcon />
            </IconButton>
        </Box>

        <Button type="button" color="primary" sx={{ mb: 4 }} startIcon={<AddIcon />} disabled>
            Добавить навык
        </Button>
    </>
);
