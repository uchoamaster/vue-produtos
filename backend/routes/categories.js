import { Router } from 'express'
import { body } from 'express-validator'
import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from '../controllers/categoryController.js'
import { validate } from '../middlewares/validate.js'

const router = Router()

const categoryRules = [
  body('name')
    .trim()
    .notEmpty().withMessage('Nome é obrigatório')
    .isLength({ min: 2, max: 100 }).withMessage('Nome deve ter entre 2 e 100 caracteres'),
  body('color')
    .optional({ checkFalsy: true })
    .matches(/^#[0-9A-Fa-f]{6}$/).withMessage('Cor deve ser um valor hexadecimal válido (ex: #6366f1)'),
  body('icon')
    .optional({ checkFalsy: true })
    .isLength({ max: 50 }).withMessage('Ícone deve ter no máximo 50 caracteres'),
]

router.get('/', getCategories)
router.post('/', categoryRules, validate, createCategory)
router.put('/:id', categoryRules, validate, updateCategory)
router.delete('/:id', deleteCategory)

export default router
