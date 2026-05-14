import { reactive } from 'vue'

// Validation rules factory functions
export const rules = {
  required: (label = 'Campo') => (v) =>
    !v && v !== 0 ? `${label} é obrigatório` : null,

  minLength: (min, label = 'Campo') => (v) =>
    v && v.trim().length < min ? `${label} deve ter pelo menos ${min} caracteres` : null,

  maxLength: (max, label = 'Campo') => (v) =>
    v && v.length > max ? `${label} deve ter no máximo ${max} caracteres` : null,

  positiveNumber: (label = 'Valor') => (v) =>
    v !== '' && v !== null && parseFloat(v) <= 0 ? `${label} deve ser maior que zero` : null,

  nonNegativeInt: (label = 'Valor') => (v) =>
    v !== '' && v !== null && (parseInt(v) < 0 || !Number.isInteger(Number(v)))
      ? `${label} deve ser um número inteiro não negativo`
      : null,

  url: (label = 'URL') => (v) => {
    if (!v) return null
    try {
      new URL(v)
      return null
    } catch {
      return `${label} inválida`
    }
  },

  hexColor: () => (v) =>
    v && !/^#[0-9A-Fa-f]{6}$/.test(v) ? 'Cor deve ser um valor hex válido (ex: #6366f1)' : null,
}

/**
 * useForm — composable de validação de formulário
 * @param {Object} initialValues - valores iniciais
 * @param {Object} validationRules - { fieldName: [ruleFn, ...] }
 */
export function useForm(initialValues, validationRules = {}) {
  const values = reactive({ ...initialValues })
  const errors = reactive({})
  const touched = reactive({})

  function validateField(field) {
    const fieldRules = validationRules[field] ?? []
    for (const rule of fieldRules) {
      const msg = rule(values[field])
      if (msg) {
        errors[field] = msg
        return false
      }
    }
    delete errors[field]
    return true
  }

  function touch(field) {
    touched[field] = true
    validateField(field)
  }

  function validate() {
    let valid = true
    for (const field in validationRules) {
      touched[field] = true
      if (!validateField(field)) valid = false
    }
    return valid
  }

  function reset(newValues = initialValues) {
    Object.assign(values, { ...newValues })
    Object.keys(errors).forEach((k) => delete errors[k])
    Object.keys(touched).forEach((k) => delete touched[k])
  }

  function fill(data) {
    Object.assign(values, { ...data })
    Object.keys(errors).forEach((k) => delete errors[k])
    Object.keys(touched).forEach((k) => delete touched[k])
  }

  return { values, errors, touched, validate, touch, reset, fill }
}
