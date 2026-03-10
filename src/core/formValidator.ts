import type { FormField } from '../types';
import { evaluateCondition } from './evaluateCondition';
import { createZodRule } from '../rules/applyRules';
import { type ZodIssue } from 'zod';

export interface ValidationResult {
    success: boolean;
    errors: { path: string; message: string; key: string }[];
    data: any;
}

export function validateForm(data: any, fields: FormField[]): ValidationResult {
    let errors: { path: string; message: string; key: string }[] = [];

    function traverse(currentFields: FormField[], currentData: any, currentPath: string = "") {
        if (!currentFields || !Array.isArray(currentFields)) return;

        currentFields.forEach(field => {
            const fieldPath = currentPath ? `${currentPath}.${field.key}` : field.key;

            if (field.conditional) {
                const isVisible = evaluateCondition(field.conditional, data);
                if (!isVisible) return;
            }

            if (field.component === 'sub-form' && field.fields) {
                const nestedData = currentData && currentData[field.key] ? currentData[field.key] : currentData;
                traverse(field.fields, nestedData, fieldPath);
                return;
            }

            if (field.validation) {
                const value = currentData ? currentData[field.key] : undefined;
                const fieldLabel = field.label || field.key;

                const zodSchema = createZodRule(field.validation, fieldLabel);
                const parsed = zodSchema.safeParse(value);

                if (!parsed.success) {
                    parsed.error.issues.forEach((issue: ZodIssue) => {
                        errors.push({
                            path: fieldPath,
                            message: issue.message,
                            // ✨ 2. Extraemos el código interno de Zod
                            key: issue.code
                        });
                    });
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