const MESSAGES = {
    valueMissing: () => 'Заповніть це обов’язкове поле.',
    tooShort: (field) => `Введіть щонайменше ${field.minLength} символів (зараз ${field.value.length}).`,
    tooLong: (field) => `Введіть не більше ${field.maxLength} символів (зараз ${field.value.length}).`,
    rangeUnderflow: (field) => `Значення має бути не менше ${field.min}.`,
    rangeOverflow: (field) => `Значення має бути не більше ${field.max}.`,
    stepMismatch: (field) => `Вкажіть значення з кроком ${field.step}.`,
    typeMismatch: (field) => {
        if (field.type === 'email') {
            return 'Введіть коректну електронну адресу у форматі name@example.com.';
        }
        if (field.type === 'url') {
            return 'Введіть коректну веб-адресу, що починається з https://.';
        }
        return 'Введіть значення у правильному форматі.';
    },
    patternMismatch: (field) => field.dataset.patternMessage ?? 'Значення не відповідає очікуваному формату.',
    badInput: () => 'Введіть коректне числове значення.'
};
export function getNativeMessage(field) {
    const failed = Object.keys(MESSAGES).find((key) => field.validity[key]);
    return failed === undefined ? '' : MESSAGES[failed](field);
}
//# sourceMappingURL=messages.js.map