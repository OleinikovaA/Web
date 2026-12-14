import { normalize } from './collection.js';
export function validateTrimmedLength(min, max) {
    return (value) => {
        const trimmed = String(value).trim();
        if (trimmed.length === 0) {
            return '';
        }
        if (trimmed.length < min) {
            return `Введіть щонайменше ${min} символів без урахування пробілів на краях.`;
        }
        if (max !== undefined && trimmed.length > max) {
            return `Текст не повинен перевищувати ${max} символів.`;
        }
        return '';
    };
}
export const validateTitleUnique = (value, context) => {
    const needle = normalize(value);
    if (needle === '') {
        return '';
    }
    const duplicate = (context.items ?? []).some((item) => item.id !== context.currentId && normalize(item.title) === needle);
    return duplicate ? 'Пристрій із такою назвою вже існує в каталозі.' : '';
};
export const validateNotInFuture = (value, context) => {
    if (!value || !context.today) {
        return '';
    }
    return value > context.today ? 'Дата додавання не може бути в майбутньому.' : '';
};
export const validateWarrantyDependency = (value, context) => {
    const inStock = Boolean(context.formValues?.inStock);
    const trimmed = String(value).trim();
    if (inStock && trimmed === '') {
        return 'Для пристрою в наявності обов’язково вкажіть термін гарантії (1–60 міс.).';
    }
    return '';
};
export const validateWorkingHours = (value) => {
    if (!value) {
        return '';
    }
    return value < '09:00' || value > '19:00'
        ? 'Оберіть зручний час дзвінка в робочі години з 09:00 до 19:00.'
        : '';
};
export const ADMIN_RULES = {
    title: [validateTrimmedLength(3, 80), validateTitleUnique],
    addedAt: [validateNotInFuture],
    warrantyMonths: [validateWarrantyDependency],
    specs: [validateTrimmedLength(10, 200)],
    summary: [validateTrimmedLength(20, 600)],
};
export const FEEDBACK_RULES = {
    callTime: [validateWorkingHours],
    comment: [validateTrimmedLength(10, 500)],
};
//# sourceMappingURL=validators.js.map