import { Card, CardActions, CardContent, CardMedia, Typography } from '@mui/material';
import type { ReactNode } from 'react';
import type { Product } from './model';

type Props = Product & {
    actionSlot: ReactNode;
};

export const ProductCard = ({ pictures, name, price, actionSlot }: Props) => {
    return (
        <Card sx={{ maxWidth: 320, width: '100%', mb: 4, mx: 4 }}>
            <CardMedia sx={{ height: 140, backgroundSize: 'cover' }} image={pictures} title="green iguana" />
            <CardContent>
                <Typography gutterBottom variant="h5" component="div">
                    {name}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Price: {price.toLocaleString('ru-RU')}
                </Typography>
            </CardContent>
            <CardActions>{actionSlot}</CardActions>
        </Card>
    );
};
