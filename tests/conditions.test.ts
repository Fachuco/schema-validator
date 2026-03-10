import { describe, it, expect } from 'vitest';
import { evaluateCondition } from '../src/core/evaluateCondition';
import type { Conditional } from '../src/types';

describe('evaluateCondition Engine', () => {
    const formData = {
        userRole: 'admin',
        accountStatus: 'active'
    };

    it('should show the field if the "equals" condition is met', () => {
        const condition: Conditional = {
            if: { field: 'userRole', operator: 'equals', value: 'admin' },
            then: ['show'],
            else: ['hide']
        };
        expect(evaluateCondition(condition, formData)).toBe(true);
    });

    it('should hide the field if the "equals" condition is not met', () => {
        const condition: Conditional = {
            if: { field: 'userRole', operator: 'equals', value: 'guest' },
            then: ['show'],
            else: ['hide']
        };
        expect(evaluateCondition(condition, formData)).toBe(false);
    });

    it('should show the field if the "in" condition is met', () => {
        const condition: Conditional = {
            if: { field: 'accountStatus', operator: 'in', value: ['active', 'pending'] },
            then: ['show'],
            else: ['hide']
        };
        expect(evaluateCondition(condition, formData)).toBe(true);
    });
});