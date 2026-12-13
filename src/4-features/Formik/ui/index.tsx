import { Box, Button, Container, Divider, Typography } from '@mui/material';
import { FirstName } from './FirstName';
import { LastName } from './LastName';
import { MiddleName } from './MiddleName';
import { Skills } from './Skills';

export const FormikForm = () => (
    <Box
        sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexFlow: 'column',
        }}
    >
        <Typography variant="h4" sx={{ mb: 4 }}>
            Formik form
        </Typography>
        <Container maxWidth="sm" sx={{ width: '100%' }}>
            <form noValidate onSubmit={(event) => event.preventDefault()}>
                <FirstName />
                <MiddleName />
                <LastName />

                <Divider variant="middle" sx={{ mb: 4 }} />
                <Skills />

                <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mb: 2 }}>
                    <Button type="button" variant="outlined" disabled>
                        Очистить форму
                    </Button>
                    <Button type="submit" variant="contained">
                        Отправить
                    </Button>
                </Box>
            </form>
        </Container>
    </Box>
);
