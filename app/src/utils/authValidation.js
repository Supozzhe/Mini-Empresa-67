/**
 * Validaciones de autenticación para correo electrónico y contraseña.
 */

// Conjunto de TLDs (Dominios de Nivel Superior) reales a nivel mundial y regional
const VALID_TLDS = new Set([
  // Globales & Comerciales
  "com", "org", "net", "edu", "gov", "mil", "info", "biz", "io", "app", "dev", "ai",
  "tech", "online", "site", "store", "me", "xyz", "pro", "page", "blog", "link",
  "live", "shop", "vip", "cloud", "digital", "email", "design", "games", "gg", "co",
  "tv", "cc", "work", "world", "club", "space", "news", "media", "agency", "fit",
  
  // Códigos de País (ccTLDs) - Perú, Latinoamérica y Globales principales
  "pe", "es", "mx", "ar", "cl", "br", "ec", "ve", "bo", "uy", "py", "cr", "gt",
  "hn", "ni", "pa", "do", "pr", "us", "uk", "de", "fr", "it", "ca", "au", "nz",
  "ru", "jp", "kr", "cn", "in", "la", "eu",
  
  // Dominios ccTLDs de segundo nivel frecuentes
  "com.pe", "edu.pe", "gob.pe", "org.pe", "net.pe", "nom.pe", "mil.pe",
  "com.mx", "edu.mx", "gob.mx", "org.mx",
  "com.ar", "edu.ar", "gob.ar", "org.ar",
  "com.co", "edu.co", "gob.co", "org.co",
  "com.br", "edu.br", "gov.br", "org.br",
  "com.cl", "edu.cl", "gob.cl",
  "com.ec", "edu.ec", "gob.ec",
  "com.es", "edu.es", "gob.es", "org.es",
  "co.uk", "org.uk", "gov.uk", "ac.uk"
]);

/**
 * Valida si el correo electrónico tiene un formato correcto y pertenece a un TLD mundial existente.
 */
export const isValidEmail = (email) => {
  if (!email || typeof email !== "string" || /\s/.test(email)) return false;

  const basicRegex = /^[a-zA-Z0-9._%+-]+@([a-zA-Z0-9.-]+\.[a-zA-Z]{2,})$/;
  const match = email.trim().toLowerCase().match(basicRegex);
  if (!match) return false;

  const fullDomain = match[1];
  const domainParts = fullDomain.split(".");

  if (domainParts.length < 2) return false;

  const tld1 = domainParts[domainParts.length - 1];
  const tld2 = domainParts.slice(-2).join(".");

  return VALID_TLDS.has(tld2) || VALID_TLDS.has(tld1);
};

/**
 * Valida la contraseña según las reglas de seguridad exigidas:
 * 1. Longitud >= 8 caracteres.
 * 2. Sin espacios en blanco.
 * 3. Al menos un número (0-9).
 * 4. Mezcla de mayúsculas (A-Z) y minúsculas (a-z).
 * 5. Al menos un carácter especial (todos los símbolos especiales soportados: - * ? ! @ # $ % & _ + / () {} = . , ; : ^ ~ < > " ' | \ [ ]).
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
    errors.push("Debe incluir letras minúsculas (a-z).");
  }

  if (!/[A-Z]/.test(password)) {
    errors.push("Debe incluir letras mayúsculas (A-Z).");
  }

  // Acepta cualquier carácter especial (no alfanumérico)
  const hasSpecialChar = /[^a-zA-Z0-9\s]/.test(password);
  if (!hasSpecialChar) {
    errors.push("Debe incluir al menos un carácter especial (ej. % & $ @ # ! * ? / - _ + = . , ; : ^ ~ < > () {}).");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};
