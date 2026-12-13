import { Box, Button, Modal } from '@mui/material';

interface LostDataModalProps {
    open: boolean;
    onClose: () => void;
    onLeave: () => void;
}

const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 600,
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    pt: 2,
    px: 4,
    pb: 3,
};

export const LostDataModal = ({ open, onClose, onLeave }: LostDataModalProps) => {
    return (
        <Modal
            open={open}
            onClose={onClose}
            aria-labelledby="child-modal-title"
            aria-describedby="child-modal-description"
        >
            <Box sx={{ ...style, width: 600 }}>
                <h2 id="child-modal-title">Вы уверены что хотите покинуть страницу?</h2>
                <p id="child-modal-description">Введенная информация будет утеряна</p>
                <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <Button onClick={onClose} sx={{ mx: 1 }}>
                        Остаться
                    </Button>
                    <Button sx={{ mx: 1 }} variant="contained" color="error" onClick={onLeave}>
                        Уйти
                    </Button>
                </Box>
            </Box>
        </Modal>
    );
};
