// tests/rules.test.ts
import { describe, it, expect } from 'vitest';
import { createZodRule } from '../src/rules/applyRules';
import type { ValidationRules } from '../src/types';

describe('Zod Rule Generator', () => {
    it('should create a required schema that fails on empty strings', () => {
        const rules: ValidationRules = { required: true };
        const schema = createZodRule(rules, 'Email');

        const result = schema.safeParse('');
        expect(result.success).toBe(false);
    });

    it('should validate regex patterns correctly', () => {
        const rules: ValidationRules = { pattern: '^[0-9]+$' };
        const schema = createZodRule(rules, 'Age');

        const validResult = schema.safeParse('123');
        const invalidResult = schema.safeParse('abc');

        expect(validResult.success).toBe(true);
        expect(invalidResult.success).toBe(false);
    });

    it('should use custom error messages if provided in the JSON', () => {
        const rules: ValidationRules = {
            required: true,
            errorMessages: { required: 'Custom required message for testing' }
        };
        const schema = createZodRule(rules, 'Username');

        const result = schema.safeParse('');

        if (!result.success) {
            expect(result.error.issues[0].message).toBe('Custom required message for testing');
        }
    });

    it('should fallback to default english messages if custom ones are missing', () => {
        const rules: ValidationRules = { required: true };
        const schema = createZodRule(rules, 'Password');

        const result = schema.safeParse('');

        if (!result.success) {
            expect(result.error.issues[0].message).toContain('Password cannot be empty');
        }
    });
});