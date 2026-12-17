import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { Box, IconButton, Typography } from '@mui/material';
import { generateProducts, ProductCard } from '@/5-entities/Products/Card';

const PRIMARY = 'primary' as const;
const RED = 'error' as const;

const COLOR = Math.random() > 0.5 ? PRIMARY : RED;
const PRODUCTS = generateProducts(9);

export const ClickStatistics = () => {
    return (
        <Box>
            <Typography variant="h3" align="center" sx={{ mb: 6 }}>
                Статистика кликов без ререндера
            </Typography>

            <Box sx={{ display: 'flex', flexWrap: 'wrap' }}>
                {PRODUCTS.map((product) => (
                    <ProductCard
                        key={product.id}
                        id={product.id}
                        name={product.name}
                        price={product.price}
                        pictures={product.pictures}
                        actionSlot={
                            <IconButton color={COLOR}>
                                <ShoppingCartIcon />
                            </IconButton>
                        }
                    />
                ))}
            </Box>
        </Box>
    );
};
