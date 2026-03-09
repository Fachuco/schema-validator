import { describe, it, expect } from 'vitest';
import { validateForm } from '../src/core/formValidator';
import type { FormField } from '../src/types';

describe('validateForm (Core Engine)', () => {
    const schema: FormField[] = [
        {
            component: 'select',
            key: 'countryCodeOfRegistration',
            label: 'País de registro',
            validation: { required: true }
        },
        {
            component: 'text-field',
            key: 'rfc',
            label: 'RFC',
            validation: { required: true, pattern: '^[A-Z]{4}[0-9]{6}[A-Z0-9]{3}$' },
            conditional: {
                if: { field: 'countryCodeOfRegistration', operator: 'equals', value: 'MX' },
                then: ['show'],
                else: ['hide']
            }
        },
        {
            component: 'text-field',
            key: 'documentId',
            label: 'CI',
            validation: { required: true, minLength: 7 },
            conditional: {
                if: { field: 'countryCodeOfRegistration', operator: 'equals', value: 'BO' },
                then: ['show'],
                else: ['hide']
            }
        }
    ];

    it('debe exigir el RFC y ocultar el CI cuando el país es México (MX)', () => {
        const dataMX = {
            countryCodeOfRegistration: 'MX',
        };

        const result = validateForm(dataMX, schema);

        expect(result.success).toBe(false);
        expect(result.errors.some(e => e.path === 'rfc')).toBe(true);
        expect(result.errors.some(e => e.path === 'documentId')).toBe(false);
    });

    it('debe exigir el CI y ocultar el RFC cuando el país es Bolivia (BO)', () => {
        const dataBO = {
            countryCodeOfRegistration: 'BO',
            documentId: '123'
        };

        const result = validateForm(dataBO, schema);

        expect(result.success).toBe(false);
        expect(result.errors.some(e => e.path === 'documentId')).toBe(true);
        expect(result.errors.some(e => e.path === 'rfc')).toBe(false); // RFC no debe dar error
    });

    it('debe ser exitoso cuando los datos son correctos para Bolivia', () => {
        const validDataBO = {
            countryCodeOfRegistration: 'BO',
            documentId: '1234567'
        };

        const result = validateForm(validDataBO, schema);

        expect(result.success).toBe(true);
        expect(result.errors.length).toBe(0);
    });
});