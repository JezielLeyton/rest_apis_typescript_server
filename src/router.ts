import { Router } from 'express'
import { body, param } from 'express-validator'
import { createProduct, deleteProduct, getProduct, getProductById, updateAvailability, updateProduct } from './handlers/product'
import { handleImputsErrors } from './middleware'

const router = Router()

/**
 * @swagger
 * components: 
 *   schemas: 
 *     Product: 
 *       type: object
 *       properties: 
 *         id:
 *           type: integer
 *           description: The Product ID
 *           example: 1
 *         name:
 *           type: string
 *           description: The Product name
 *           example: Monitor curvo de 49 pulgadas
 *         price:
 *           type: number
 *           description: The Product price
 *           example: 300 
 *         availability:
 *           type: boolean
 *           description: The Product availability
 *           example: true 
 */

/**
 * @swagger
 * /api/products:
 *   get:
 *     summary: Get a List of Products
 *     tags: 
 *       - Products
 *     description: Return a list of products
 *     responses: 
 *       200:
 *         description: Successful response
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Product'
 *   post: 
 *     summary: Create a new product
 *     tags: 
 *       - Products
 *     description: Returns a new record in the database
 *     requestBody: 
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties: 
 *               name:
 *                 type: string
 *                 example: "Monitor Curvo 32 pulgadas"
 *               price:
 *                 type: number
 *                 example: 300
 *     responses: 
 *       201:
 *         description: Successful response
 *         content: 
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product' 
 *       400:
 *         description: Bad Request - Invalid input data
 *
 * /api/products/{id}:
 *   get:
 *     summary: Get a Product by ID
 *     tags: 
 *       - Products
 *     description: Return a product based on its unique ID
 *     parameters:
 *       - in: path 
 *         name: id
 *         description: The ID of the product to retrieve
 *         required: true
 *         schema: 
 *           type: integer
 *     responses: 
 *       200: 
 *         description: Successful response
 *         content: 
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       400:
 *         description: Bad Request - Invalid ID
 *       404: 
 *         description: Not found
 *   put:
 *     summary: Updates a product with user input
 *     tags: 
 *       - Products
 *     description: Return the updated product
 *     parameters: 
 *       - in: path 
 *         name: id
 *         description: The ID of the product to update
 *         required: true
 *         schema: 
 *           type: integer 
 *     requestBody:  
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties: 
 *               name:
 *                 type: string
 *                 example: "Monitor Curvo 32 pulgadas"
 *               price:
 *                 type: number
 *                 example: 300
 *               availability:
 *                 type: boolean
 *                 example: false
 *     responses:
 *       200:
 *         description: Successful response
 *         content: 
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'   
 *       400:
 *         description: Bad Request - Invalid ID or Input
 *       404:
 *         description: Product not found
 *   patch:
 *     summary: Update Product Availability
 *     tags:
 *       - Products
 *     description: Return the updated availability
 *     parameters: 
 *       - in: path 
 *         name: id
 *         description: The ID of the product to update availability
 *         required: true
 *         schema: 
 *           type: integer 
 *     responses: 
 *       200:
 *         description: Successful response
 *         content: 
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'   
 *       400:
 *         description: Bad Request - Invalid ID 
 *       404:
 *         description: Product not found 
 *   delete:
 *     summary: Delete a Product by a given ID
 *     tags:
 *       - Products
 *     description: Deletes a product from the database
 *     parameters:
 *       - in: path
 *         name: id
 *         description: The ID of the product to delete
 *         required: true
 *         schema:
 *           type: string
 *           value: 'Producto Eliminado'
 *     responses:
 *       200:
 *         description: Product deleted successfully
 *       400:
 *         description: Bad Request - Invalid ID
 *       404:
 *         description: Product not found
 */

// Rutas Express
router.get('/', getProduct)

router.post('/',
  body('name').notEmpty().withMessage('El nombre del Producto no puede ir vacío'),
  body('price')
    .isNumeric().withMessage('Valor no válido')
    .notEmpty().withMessage('El precio no puede ir vacío')
    .custom(value => value > 0).withMessage('Precio no válido'), 
  handleImputsErrors,         
  createProduct 
)

router.get('/:id', 
  param('id').isInt().withMessage('ID no válido'),
  handleImputsErrors,    
  getProductById
)

router.put('/:id', 
  param('id').isInt().withMessage('ID no válido'),
  body('name').notEmpty().withMessage('El nombre no puede ir vacío'),
  body('price')
    .isNumeric().withMessage('Valor no válido')
    .notEmpty().withMessage('El precio no puede ir vacío')
    .custom(value => value > 0).withMessage('Precio no válido'),
  body('availability').isBoolean().withMessage('Valor no válido'),
  handleImputsErrors,   
  updateProduct
)

router.patch('/:id', 
  param('id').isInt().withMessage('ID no válido'),
  handleImputsErrors,
  updateAvailability 
)

router.delete('/:id',
  param('id').isInt().withMessage('ID no válido'),
  handleImputsErrors,
  deleteProduct
)

export default router
