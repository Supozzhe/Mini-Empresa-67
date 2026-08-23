/**
 * Validaciones de autenticación para correo electrónico y contraseña.
 */

// Regex para correo válido sin espacios
export const isValidEmail = (email) => {
  if (!email || /\s/.test(email)) return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Conjunto de caracteres especiales permitidos
export const SPECIAL_CHARS_REGEX = /[-*?!@#$/() {}=.,;:]/;

/**
 * Valida la contraseña según las reglas de seguridad exigidas:
 * 1. Longitud >= 8 caracteres.
 * 2. Sin espacios en blanco.
 * 3. Al menos un número (0-9).
 * 4. Mezcla de mayúsculas (A-Z) y minúsculas (a-z).
 * 5. Al menos un carácter especial (- * ? ! @ # $ / () {} = . , ; :).
 */
export const validatePassword = (password) => {
  const errors = [];

  if (!password) {
    return { isValid: false, errors: ["La contraseña es requerida."] };
  }

  if (/\s/.test(password)) {
    errors.push("No debe tener espacios en blanco.");
  }

  if (password.length < 8) {
    errors.push("Debe tener una longitud mayor o igual a 8 caracteres.");
  }

  if (!/[0-9]/.test(password)) {
    errors.push("Debe incluir números (0-9).");
  }

  if (!/[a-z]/.test(password)) {
    errors.push("Debe incluir letras minúsculas.");
  }

  if (!/[A-Z]/.test(password)) {
    errors.push("Debe incluir letras mayúsculas.");
  }

  // Verificar caracteres especiales permitidos: - * ? ! @ # $ / () {} = . , ; :
  const hasSpecialChar = /[-*?!@#$/(){}=.,;:]/.test(password);
  if (!hasSpecialChar) {
    errors.push("Debe incluir al menos un carácter especial (- * ? ! @ # $ / () {} = . , ; :).");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};
