import { useEffect, useRef, useState } from 'react';

const EMPTY_TIMEOUT_ID = -1;

export const useThrottle = <V>(value: V, throttleMS: number): V => {
    const [throttleValue, setThrottleValue] = useState(value);

    const storeRef = useRef({
        actualValue: value,
        timeoutId: EMPTY_TIMEOUT_ID,
    });

    useEffect(
        () => () => {
            if (storeRef.current.timeoutId > -1) {
                clearTimeout(storeRef.current.timeoutId);
                storeRef.current.timeoutId = EMPTY_TIMEOUT_ID;
            }
        },
        [],
    );

    useEffect(() => {
        storeRef.current.actualValue = value;

        if (storeRef.current.timeoutId > EMPTY_TIMEOUT_ID) return;

        storeRef.current.timeoutId = setTimeout(() => {
            setThrottleValue(storeRef.current.actualValue);

            storeRef.current.timeoutId = EMPTY_TIMEOUT_ID;
        }, throttleMS);
    }, [value, throttleMS]);

    return throttleValue;
};
