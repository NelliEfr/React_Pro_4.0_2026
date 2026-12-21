import { z } from 'zod';

export const isRecord = (value: unknown): value is Record<PropertyKey, unknown> => {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
};

// From https://github.com/sindresorhus/is/blob/master/source/index.ts
export function isPlainObject(value: unknown): value is Record<PropertyKey, unknown> {
    if (Object.prototype.toString.call(value) !== '[object Object]') {
        return false;
    }
    const prototype = Object.getPrototypeOf(value);

    return prototype === null || prototype === Object.getPrototypeOf({});
}

export const hasOwnProperty = <O extends object, P extends PropertyKey>(
    obj: O,
    prop: P,
): obj is O & Record<P, unknown> => {
    return Object.prototype.hasOwnProperty.call(obj, prop);
};

export const getMessageFromError = (error: unknown, defaultErrorMessage: string): string => {
    return (
        (isRecord(error) && hasOwnProperty(error, 'message') && typeof error.message === 'string' && error.message) ||
        defaultErrorMessage
    );
};

const ErrorSchema = z.looseObject({
    message: z.string(),
});

export const parseMessageFromErrorWithZod = (error: unknown, defaultErrorMessage: string) => {
    const result = ErrorSchema.safeParse(error);

    if (result.success) {
        return result.data.message;
    }

    return defaultErrorMessage;
};
