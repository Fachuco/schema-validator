// tests/rules.test.ts
import { describe, it, expect } from 'vitest';
import { applyRules } from '../src/rules/applyRules';

describe('applyRules', () => {
    it('falla si un campo requerido está vacío', () => {
        const rules = { required: true, errorMessages: { required: "El RFC es obligatorio" } };
        const errors = applyRules("", rules, "rfc");

        expect(errors.length).toBe(1);
        expect(errors[0].message).toBe("El RFC es obligatorio");
    });

    it('valida correctamente un regex de formato (ej. CI Boliviano)', () => {
        const rules = { pattern: "^[0-9]{7,9}$", errorMessages: { pattern: "Solo números" } };

        // Falla con letras
        const errorsInvalid = applyRules("12345ABC", rules, "documentId");
        expect(errorsInvalid.length).toBe(1);
        expect(errorsInvalid[0].message).toBe("Solo números");

        // Pasa con 7 números
        const errorsValid = applyRules("1234567", rules, "documentId");
        expect(errorsValid.length).toBe(0);
    });
});