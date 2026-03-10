// src/rules/applyRules.ts
import { z, type ZodTypeAny } from 'zod';
import type { ValidationRules } from '../types';

export function createZodRule(rules: ValidationRules | undefined, label: string): ZodTypeAny {
    if (!rules) return z.any().optional();

    const customMsgs = rules.errorMessages || {};

    let stringSchema = z.string({
        message: `${label} must be a string`
    });

    if (rules.required) {
        stringSchema = stringSchema.min(1, {
            message: customMsgs.required || `${label} cannot be empty`
        });
    }

    if (rules.minLength) {
        stringSchema = stringSchema.min(rules.minLength, {
            message: customMsgs.minLength || `Must be at least ${rules.minLength} characters long`
        });
    }

    if (rules.maxLength) {
        stringSchema = stringSchema.max(rules.maxLength, {
            message: customMsgs.maxLength || `Must be a maximum of ${rules.maxLength} characters`
        });
    }

    if (rules.pattern) {
        stringSchema = stringSchema.regex(new RegExp(rules.pattern), {
            message: customMsgs.pattern || `Invalid format for ${label}`
        });
    }

    if (!rules.required) {
        return stringSchema.optional().or(z.literal(''));
    }

    return stringSchema;
}