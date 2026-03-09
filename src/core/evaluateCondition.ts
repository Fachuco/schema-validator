import type { Conditional } from '../types';
import { getByPath } from '../utils/getByPath';


export function evaluateCondition(
    conditional: Conditional | undefined,
    fullFormData: Record<string, any>
): boolean {
    if (!conditional || !conditional.if) return true;

    const condition = conditional.if;

    const fieldValue = getByPath(fullFormData, condition.field) ?? fullFormData[condition.field];

    let isMatch = false;

    if (condition.operator === 'equals') {
        isMatch = fieldValue === condition.value;
    } else if (condition.operator === 'in' && Array.isArray(condition.value)) {
        isMatch = condition.value.includes(fieldValue);
    } else if (condition.values && Array.isArray(condition.values)) {
        isMatch = condition.values.includes(fieldValue);
    }

    if (isMatch) {
        return conditional.then?.includes('show') ?? true;
    } else {
        return !(conditional.else?.includes('hide') ?? false);
    }
}