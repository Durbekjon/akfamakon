import express from 'express'
import { PORT } from './config/const.config.js'
import connect from './config/db.config.js'
import cors from 'cors'

const app = express()
app.use(express.json())
import path from 'path'
const __dirname = path.resolve()
app.use(express.urlencoded({ extended: false }))
app.use(cors({
  origin: ['https://akfamakon.uz'],
  credentials: true
}))

import auth from './routes/auth.route.js'
import file from './routes/file.route.js'
import settings from './routes/settings.route.js'
import partners from './routes/partner.route.js'
import service from './routes/service.route.js'
import product from './routes/product.route.js'
import portfolio from './routes/portfolio.route.js'
import news from './routes/news.route.js'
import slider from './routes/slider.route.js'
import banner from './routes/banner.route.js'
import reception from './routes/reception.route.js'
import statistics from './routes/statistics.route.js'
import visit from './routes/visit.route.js'

app.use('/api/auth', auth)
app.use('/api/file', file)
app.use('/api/settings', settings)
app.use('/api/partners', partners)
app.use('/api/service', service)
app.use('/api/product', product)
app.use('/api/portfolio', portfolio)
app.use('/api/news', news)
app.use('/api/slider', slider)
app.use('/api/banner', banner)
app.use('/api/reception', reception)
app.use('/api/statistics', statistics)
app.use('/api/visit', visit)


// Render SSR front section start
app.use('/', express.static(path.join(__dirname, 'dist')))

// Render SSR front section start
app.get('*', (req, res) => {
  res.sendFile(path.resolve(__dirname, 'dist', 'index.html'))
})

app.listen(PORT, () => {
  connect()
  console.log('Server opening on port:' + PORT)
})
