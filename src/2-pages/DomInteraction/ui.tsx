import { Box, Typography } from '@mui/material';
import { useRef, useState, type ComponentProps } from 'react';
import { DayPickerWrapper } from '@/6-shared/ui/DayPicker';

export const DomInteraction = () => {
    const [startDate, setStartDate] = useState<Date | undefined>(undefined);
    const [endDate, setEndDate] = useState<Date | undefined>(undefined);

    const endDateInputRef = useRef<HTMLInputElement>(null);

    const selectHandler: ComponentProps<typeof DayPickerWrapper>['onSelect'] = (newDate) => {
        setStartDate(newDate);
        endDateInputRef.current?.click();
    };

    return (
        <Box>
            <Typography variant="h3" align="center" sx={{ mb: 6 }}>
                Управление DOM через ref
            </Typography>

            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                <DayPickerWrapper label="Дата начала" selectedDay={startDate} onSelect={selectHandler} />
                <DayPickerWrapper
                    ref={endDateInputRef}
                    label="Дата окончания"
                    selectedDay={endDate}
                    onSelect={setEndDate}
                />
            </Box>
        </Box>
    );
};
