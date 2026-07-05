interface Options {
    isNumeric?: boolean;
    max?: number;
    min?: number;
    length?: number;
    duration?: boolean;
    allowSpecialCharacters?: boolean;
    notRequired?: boolean;
}

export const validations = {
    genericField: (name: string, options: Options = {}) => {
        
        const validations: any = {
            required: `${name} es obligatorio`,
            validate: {
                noLeadingTrailingSpaces: (value: string) =>
                    String(value).trim().length === String(value).length || `Sin espacios al inicio o final`,
                noSpecialCharacters: (value: string) =>
                    !/[^a-zA-Z0-9 .,áéíóúÁÉÍÓÚñÑ]/.test(value) || `Sin caracteres especiales`,
            },
        };

        if (options.isNumeric) {
            validations.validate.isPositiveNumber = (value: string) => {
                const numericValue = Number(value);
                return !isNaN(numericValue) && numericValue > 0 || `Debe ser mayor a 0`;
            };
            validations.validate.isIntegerNumber = (value: string) => {
                const numericValue = Number(value);
                return Number.isInteger(numericValue) || `Debe ser un número entero`;
            };
        }

        if (options.max !== undefined) {
            validations.validate.maxNumberOfChar = (value: string) => {
                return String(value).length <= options.max! || `Máximo ${options.max} caracteres`;
            };
        }

        if (options.min !== undefined) {
            validations.validate.minNumberOfChar = (value: string) => {
                return String(value).length >= options.min! || `Mínimo ${options.min} caracteres`;
            };
        }

        if (options.length !== undefined) {
            validations.validate.lengthOfChar = (value: string) => {
                return String(value).length === options.length! || `Debe tener ${options.length} caracteres`;
            };
        }

        if (options.duration) {
            validations.validate.isValidDuration = (value: string) => {
                const regex = /^([0-1][0-9]|2[0-3]):([0-5][0-9]):([0-5][0-9])$/;
                return regex.test(value) || `Formato HH:MM:SS`;
            };
        }

        if (options.allowSpecialCharacters) {
            delete validations.validate.noSpecialCharacters;
        }

        if (options.notRequired) {
            delete validations.required;
        }

        return validations;
    },
    email: {
        required: "Email obligatorio",
        pattern: {
            value: /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
            message: "Email no válido"
        }
    },
    password: {
        required: "Contraseña obligatoria",
        minLength: { value: 8, message: "Mínimo 8 caracteres" },
        maxLength: { value: 20, message: "Máximo 20 caracteres" },
        validate: {
            noLeadingTrailingSpaces: (value: string) => value.trim().length === value.length || "Sin espacios al inicio o final",
            hasLetter: (value: string) => /[a-zA-Z]/.test(value) || "Debe contener al menos una letra",
            hasNumber: (value: string) => /\d/.test(value) || "Debe contener al menos un número",
            hasSpecialChar: (value: string) => /[^a-zA-Z0-9]/.test(value) || "Debe contener un símbolo especial"
        }
    },
};
