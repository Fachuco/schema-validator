interface ValidationRules {
    required?: boolean;
    minLength?: number;
    maxLength?: number;
    pattern?: string;
    phone?: boolean;
    fileTypes?: string[];
    maxSize?: number;
    errorMessages?: Record<string, string>;
}
interface Condition {
    field: string;
    operator?: 'equals' | 'in';
    value?: any;
    values?: any[];
}
interface Conditional {
    if: Condition;
    then?: string[];
    else?: string[];
}
interface FormField {
    component: string;
    key: string;
    label?: string;
    validation?: ValidationRules;
    conditional?: Conditional;
    fields?: FormField[];
    [key: string]: any;
}

interface ValidationError {
    path: string;
    message: string;
}

interface ValidationResult {
    success: boolean;
    errors: ValidationError[];
    data: any;
}
declare function validateForm(data: any, fields: FormField[]): ValidationResult;

export { type Condition, type Conditional, type FormField, type ValidationResult, type ValidationRules, validateForm };
