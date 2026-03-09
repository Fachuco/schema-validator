export interface ValidationRules {
    required?: boolean;
    minLength?: number;
    maxLength?: number;
    pattern?: string;
    phone?: boolean;
    fileTypes?: string[];
    maxSize?: number;
    errorMessages?: Record<string, string>;
}
export interface Condition {
    field: string;
    operator?: 'equals' | 'in';
    value?: any;
    values?: any[];
}
export interface Conditional {
    if: Condition;
    then?: string[];
    else?: string[];
}
export interface FormField {
    component: string;
    key: string;
    label?: string;
    validation?: ValidationRules;
    conditional?: Conditional;
    fields?: FormField[];
    [key: string]: any;
}
//# sourceMappingURL=index.d.ts.map