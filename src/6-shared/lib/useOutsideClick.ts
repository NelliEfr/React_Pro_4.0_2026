import { useEffect, type RefObject } from 'react';

interface UseOutsideClickParams<E extends HTMLElement | null> {
    action: () => void;
    elementRef: RefObject<E>;
}

export const useOutsideClick = <E extends HTMLElement | null>({ action, elementRef }: UseOutsideClickParams<E>) => {
    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (elementRef.current && !elementRef.current.contains(e.target as Node)) {
                action();
            }
        };

        addEventListener('click', handler);

        return () => {
            removeEventListener('click', handler);
        };
    }, [action, elementRef]);
};
