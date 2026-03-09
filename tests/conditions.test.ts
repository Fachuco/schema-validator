// tests/conditions.test.ts
import { describe, it, expect } from 'vitest';
import { evaluateCondition } from '../src/core/evaluateCondition';
import type { Conditional } from '../src/types';

describe('evaluateCondition', () => {
    const formData = {
        countryCodeOfRegistration: 'BO', // Simulamos que el usuario eligió Bolivia
    };

    it('debe mostrar el campo si la condición "equals" se cumple (Bolivia)', () => {
        const condition: Conditional = {
            if: { field: 'countryCodeOfRegistration', operator: 'equals', value: 'BO' },
            then: ['show'],
            else: ['hide']
        };
        expect(evaluateCondition(condition, formData)).toBe(true);
    });

    it('debe ocultar el campo si la condición "equals" no se cumple (México)', () => {
        const condition: Conditional = {
            if: { field: 'countryCodeOfRegistration', operator: 'equals', value: 'MX' },
            then: ['show'],
            else: ['hide']
        };
        expect(evaluateCondition(condition, formData)).toBe(false);
    });

    it('debe mostrar el campo si la condición "in" se cumple', () => {
        const condition: Conditional = {
            if: { field: 'countryCodeOfRegistration', operator: 'in', value: ['BO', 'AR', 'PE'] },
            then: ['show'],
            else: ['hide']
        };
        expect(evaluateCondition(condition, formData)).toBe(true);
    });
});