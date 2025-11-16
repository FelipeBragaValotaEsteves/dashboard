const express = require('express')
const { Pool } = require('pg')
const client = require('prom-client')

const app = express()
const register = new client.Registry()

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'salesdb'
})

const httpRequestCounter = new client.Counter({
  name: 'http_requests_total',
  help: 'Total de requisições HTTP',
  labelNames: ['method', 'route', 'status_code']
})

const httpRequestDuration = new client.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duração das requisições HTTP em segundos',
  labelNames: ['method', 'route', 'status_code'],
  buckets: [0.01, 0.05, 0.1, 0.3, 0.5, 1, 2, 5]
})

register.registerMetric(httpRequestCounter)
register.registerMetric(httpRequestDuration)
register.setDefaultLabels({ app: 'sales_app' })
client.collectDefaultMetrics({ register })

app.use(async (req, res, next) => {
  const end = httpRequestDuration.startTimer()
  res.on('finish', () => {
    const labels = {
      method: req.method,
      route: req.route ? req.route.path : req.path,
      status_code: res.statusCode
    }
    httpRequestCounter.inc(labels)
    end(labels)
  })
  next()
})

app.get('/vendas', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM vendas ORDER BY id DESC LIMIT 50')
    res.json(result.rows)
  } catch (err) {
    res.status(500).json({ error: 'Erro ao buscar vendas' })
  }
})

app.get('/vendas/por-categoria', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT categoria, SUM(valor) AS total_vendas
      FROM vendas
      GROUP BY categoria
      ORDER BY total_vendas DESC
    `)
    res.json(result.rows)
  } catch (err) {
    res.status(500).json({ error: 'Erro ao agrupar vendas' })
  }
})

app.get('/metrics', async (req, res) => {
  try {
    res.set('Content-Type', register.contentType)
    res.end(await register.metrics())
  } catch (err) {
    res.status(500).end(err.message)
  }
})

const port = process.env.APP_PORT || 3000
app.listen(port, () => {
  console.log(`API rodando na porta ${port}`)
})
