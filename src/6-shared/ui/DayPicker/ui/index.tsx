import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import { Box, FormControl, IconButton, InputAdornment, InputLabel, OutlinedInput } from '@mui/material';
import { useId, useState } from 'react';
import { DayPicker } from 'react-day-picker';
import styles from './styles.module.scss';

interface Props {
    onSelect: (newDate: Date | undefined) => void;
    selectedDay: Date | undefined;
    label: string;
}

export const DayPickerWrapper = ({ label, onSelect, selectedDay }: Props) => {
    const inputId = useId();
    const [showDayPicker, setShowDayPicker] = useState(false);

    const clickHandler = () => {
        setShowDayPicker(true);
    };

    const closeDayPickerHandler = () => {
        setShowDayPicker(false);
    };

    const selectHandler = (newDate: Date) => {
        onSelect(newDate);

        closeDayPickerHandler();
    };

    return (
        <Box sx={{ position: 'relative' }}>
            <FormControl onClick={clickHandler} sx={{ m: 1, width: '25ch' }} variant="outlined">
                <InputLabel htmlFor={inputId}>{label}</InputLabel>
                <OutlinedInput
                    id={inputId}
                    value={selectedDay ? selectedDay.toDateString() : ''}
                    type="text"
                    readOnly
                    endAdornment={
                        <InputAdornment position="end">
                            <IconButton edge="end">
                                <CalendarMonthIcon />
                            </IconButton>
                        </InputAdornment>
                    }
                    label={label}
                    sx={{ mb: 2 }}
                />
            </FormControl>
            {showDayPicker && (
                <DayPicker
                    className={styles.dayPicker}
                    required
                    mode="single"
                    selected={selectedDay}
                    onSelect={selectHandler}
                />
            )}
        </Box>
    );
};
