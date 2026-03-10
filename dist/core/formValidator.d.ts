import type { FormField } from '../types';
export interface ValidationResult {
    success: boolean;
    errors: {
        path: string;
        message: string;
        key: string;
    }[];
    data: any;
}
export declare function validateForm(data: any, fields: FormField[]): ValidationResult;
//# sourceMappingURL=formValidator.d.ts.map