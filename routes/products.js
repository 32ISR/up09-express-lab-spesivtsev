const express = require('express')

const router = express.Router()

let products = [
    { id: 1, title: 'Помидор красный', price: 350, weight: 40, origin: 'Казахстан', organic: true },
    { id: 2, title: 'Огурцы', price: 621, weight: 55, origin: 'Казахстан', organic: false },
    { id: 3, title: 'Картофель', price: 215, weight: 78, origin: 'Беларусь', organic: false },
    { id: 4, title: 'Арбуз', price: 420, weight: 59, origin: 'Азербайджан', organic: true }
]

router.get("/", (req, res) => {
    res.status(200).json(products)
})

router.post('/', (req, res) => {
    const { title, price, weight, origin, organic } = req.body

    if (!title || String(title).trim().length < 2) {
        return res.status(400).json({ error: 'title обязательное поле, мин. 2 символа' })
    }

    if (typeof price !== 'number' || price <= 0) {
        return res.status(400).json({ error: 'price должно быть положительным число и больше 0' })
    }
    
    const newProduct = {
        id: Date.now(),
        title: String(title).trim(),
        price: Number(price),
        weight: Number(weight) || 0,
        origin: origin ? String(origin).trim() : 'не указан',
        organic: Boolean(organic)
    }

    products.push(newProduct)
    res.status(201).json(newProduct)
})

router.get('/:id', (req, res) => {
    const product = products.find((item) => item.id === Number(req.params.id))

    if (!product) {
        return res.status(404).json({ message: 'продукт не найден' })
    }

    res.json(product)
})

router.patch('/:id', (req, res) => {
    const productIndex = products.findIndex((item) => item.id === Number(req.params.id))

    if (productIndex === -1) {
        return res.status(404).json({ message: 'продукт не найден'})
    }

    const { id, ...updates } = req.body

    products[productIndex] = {
        ...products[productIndex],
        ...updates
    }

    res.json(products[productIndex])
})

router.delete('/:id', (req, res) => {
    const product = products.find((item) => item.id === Number(req.params.id))

    if (!product) {
        return res.status(404).json({ message: 'продукт не найден' })
    }

    products = products.filter((item) => item.id !== Number(req.params.id))
    res.status(204).end()
})

module.exports = router