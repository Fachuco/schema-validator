import type { FormField } from '../types';
import { evaluateCondition } from './evaluateCondition';
import { applyRules, type ValidationError } from '../rules/applyRules';

export interface ValidationResult {
    success: boolean;
    errors: ValidationError[];
    data: any;
}

export function validateForm(data: any, fields: FormField[]): ValidationResult {
    let errors: ValidationError[] = [];

    function traverse(currentFields: FormField[], currentData: any, currentPath: string = "") {
        if (!currentFields || !Array.isArray(currentFields)) return;

        currentFields.forEach(field => {
            const fieldPath = currentPath ? `${currentPath}.${field.key}` : field.key;

            if (field.conditional) {
                const isVisible = evaluateCondition(field.conditional, data);
                if (!isVisible) return; // Si el campo está oculto, ignoramos sus validaciones y sus hijos
            }

            if (field.component === 'sub-form' && field.fields) {
                const nestedData = currentData && currentData[field.key] ? currentData[field.key] : currentData;
                traverse(field.fields, nestedData, fieldPath);
                return;
            }

            if (field.validation) {
                const value = currentData ? currentData[field.key] : undefined;
                const fieldLabel = field.label || field.tLabel || field.key;

                const fieldErrors = applyRules(value, field.validation, fieldPath, fieldLabel);

                if (fieldErrors.length > 0) {
                    errors = errors.concat(fieldErrors);
                }
            }
        });
    }

    traverse(fields, data, "");

    return {
        success: errors.length === 0,
        errors,
        data
    };
}