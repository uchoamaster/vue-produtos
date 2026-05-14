import { Router } from 'express'
import { body } from 'express-validator'
import {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../controllers/productController.js'
import { validate } from '../middlewares/validate.js'

const router = Router()

const productRules = [
  body('name')
    .trim()
    .notEmpty().withMessage('Nome é obrigatório')
    .isLength({ min: 3, max: 200 }).withMessage('Nome deve ter entre 3 e 200 caracteres'),
  body('price')
    .notEmpty().withMessage('Preço é obrigatório')
    .isFloat({ gt: 0 }).withMessage('Preço deve ser maior que zero'),
  body('stock')
    .notEmpty().withMessage('Estoque é obrigatório')
    .isInt({ min: 0 }).withMessage('Estoque deve ser um número inteiro não negativo'),
  body('sku')
    .trim()
    .notEmpty().withMessage('SKU é obrigatório')
    .isLength({ min: 2, max: 100 }).withMessage('SKU deve ter entre 2 e 100 caracteres'),
  body('status')
    .optional()
    .isIn(['active', 'inactive']).withMessage('Status inválido'),
  body('category_id')
    .optional({ nullable: true, checkFalsy: true })
    .isInt({ gt: 0 }).withMessage('Categoria inválida'),
  body('image_url')
    .optional({ nullable: true, checkFalsy: true })
    .isURL().withMessage('URL de imagem inválida'),
  body('description')
    .optional({ nullable: true, checkFalsy: true })
    .isLength({ max: 1000 }).withMessage('Descrição deve ter no máximo 1000 caracteres'),
]

router.get('/', getProducts)
router.get('/:id', getProduct)
router.post('/', productRules, validate, createProduct)
router.put('/:id', productRules, validate, updateProduct)
router.delete('/:id', deleteProduct)

export default router
