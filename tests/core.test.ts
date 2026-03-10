// tests/core.test.ts
import { describe, it, expect } from 'vitest';
import { validateForm } from '../src/core/formValidator';
import type { FormField } from '../src/types';

describe('Core Validator Engine', () => {
    it('should fail when a required field is empty', () => {
        const schema: FormField[] = [{
            component: 'text-field',
            key: 'username',
            label: 'User Name',
            validation: { required: true }
        }];

        const result = validateForm({ username: '' }, schema);
        expect(result.success).toBe(false);
        expect(result.errors.length).toBeGreaterThan(0);
    });

    it('should pass validation when data is correct', () => {
        const schema: FormField[] = [{
            component: 'text-field',
            key: 'username',
            validation: { required: true, minLength: 3 }
        }];

        const result = validateForm({ username: 'Fachuco' }, schema);
        expect(result.success).toBe(true);
        expect(result.errors.length).toBe(0);
    });

    it('should handle sub-forms and nested paths correctly', () => {
        const schema: FormField[] = [{
            component: 'sub-form',
            key: 'address',
            fields: [{
                component: 'text-field',
                key: 'city',
                label: 'City',
                validation: { required: true }
            }]
        }];

        // Simulating missing 'city' inside 'address'
        const result = validateForm({ address: { city: '' } }, schema);
        expect(result.success).toBe(false);
        expect(result.errors[0].path).toBe('address.city');
    });

    it('should skip validation if conditional field is hidden', () => {
        const schema: FormField[] = [{
            component: 'text-field',
            key: 'companyName',
            conditional: {
                if: { field: 'hasCompany', operator: 'equals', value: true },
                then: ['show'],
                else: ['hide']
            },
            validation: { required: true }
        }];

        // hasCompany is false (or undefined), so companyName is hidden and shouldn't be validated
        const result = validateForm({ hasCompany: false, companyName: '' }, schema);
        expect(result.success).toBe(true);
    });
});