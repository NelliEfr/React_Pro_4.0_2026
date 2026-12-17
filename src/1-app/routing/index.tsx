import { createBrowserRouter } from 'react-router';
import { App } from '@/1-app/App';
import { ClickStatisticsPage } from '@/2-pages/ClickStatistics';
import { DomInteractionPage } from '@/2-pages/DomInteraction';
import { MainPage } from '@/2-pages/Main';
import { NotFoundPage } from '@/2-pages/NotFound';
import { PreviousValuePage } from '@/2-pages/PreviousValue';
import { ThrottlePage } from '@/2-pages/Throttle';
import { WebSocketPage } from '@/2-pages/WebSocket';

export const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            {
                index: true,
                element: <MainPage />,
            },
            {
                path: 'click-statistics',
                element: <ClickStatisticsPage />,
            },
            {
                path: 'previous-value',
                element: <PreviousValuePage />,
            },
            {
                path: 'dom-interaction',
                element: <DomInteractionPage />,
            },
            {
                path: 'throttle',
                element: <ThrottlePage />,
            },
            {
                path: 'websocket',
                element: <WebSocketPage />,
            },
            {
                path: '*',
                element: <NotFoundPage />,
            },
        ],
    },
]);
