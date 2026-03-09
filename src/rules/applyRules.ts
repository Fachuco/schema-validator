import type { ValidationRules } from '../types';

export interface ValidationError {
    path: string;
    message: string;
}

export function applyRules(
    value: any,
    rules: ValidationRules | undefined,
    path: string,
    label: string = path
): ValidationError[] {
    if (!rules) return [];

    const errors: ValidationError[] = [];
    const customMessages = rules.errorMessages || {};


    const isEmpty = value === undefined || value === null || value === '';

    if (rules.required && isEmpty) {
        errors.push({
            path,
            message: customMessages.required || `El campo ${label} es obligatorio`
        });
        return errors;
    }

    if (isEmpty) return errors;

    const stringValue = String(value);

    if (rules.minLength !== undefined && stringValue.length < rules.minLength) {
        errors.push({
            path,
            message: customMessages.minLength || `Debe tener al menos ${rules.minLength} caracteres`
        });
    }

    if (rules.maxLength !== undefined && stringValue.length > rules.maxLength) {
        errors.push({
            path,
            message: customMessages.maxLength || `Debe tener máximo ${rules.maxLength} caracteres`
        });
    }

    if (rules.pattern) {
        const regex = new RegExp(rules.pattern);
        if (!regex.test(stringValue)) {
            errors.push({
                path,
                message: customMessages.pattern || `El formato de ${label} es inválido`
            });
        }
    }

    return errors;
}