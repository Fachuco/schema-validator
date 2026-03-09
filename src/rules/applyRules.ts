import { z, type ZodTypeAny } from 'zod';
import type { ValidationRules } from '../types';

export function createZodRule(rules: ValidationRules | undefined, label: string): ZodTypeAny {
    if (!rules) return z.any().optional();

    const customMsgs = rules.errorMessages || {};

    let schema = z.string({
        message: `${label} must be a string`
    });

    if (!rules.required) {
        schema = schema.optional().or(z.literal('')) as any;
    } else {
        schema = schema.min(1, {
            message: customMsgs.required || `${label} cannot be empty`
        });
    }

    if (rules.minLength) {
        schema = schema.min(rules.minLength, {
            message: customMsgs.minLength || `Must be at least ${rules.minLength} characters long`
        });
    }

    if (rules.maxLength) {
        schema = schema.max(rules.maxLength, {
            message: customMsgs.maxLength || `Must be a maximum of ${rules.maxLength} characters`
        });
    }

    if (rules.pattern) {
        schema = schema.regex(new RegExp(rules.pattern), {
            message: customMsgs.pattern || `Invalid format for ${label}`
        });
    }

    return schema;
}