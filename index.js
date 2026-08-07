//tool that lets your Node code talk to MySQL
import mysql from 'mysql2/promise'

// E6 syntax and structure to define routes/paths and handle requests
import express from 'express'

// loads variables from .env into process.env
import 'dotenv/config'

const pool = mysql.createPool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT
})


const app = express()

app.use(express.json())

// Route with a path for 'products'
// returns all the products in the database.
app.get('/products', async (req, res) =>  {
  const [rows] = await pool.query('SELECT * FROM products')
  res.json(rows)
})

// returns a single product based on its primary key.
app.get('/products/:product_code', async (req, res) => {
  const {product_code} = req.params 
  const [rows] = await pool.query('SELECT * FROM products WHERE product_code = ?', [product_code])
  res.json(rows)
})

//  inserts a new product within the database.
app.post('/products', async(req, res) => {
  const {product_code, product_name, product_price, product_quantity} = req.body 
   const [rows] = await pool.query('INSERT INTO products (product_code, product_name, product_price, product_quantity) VALUES (?,?,?,?)', [product_code, product_name, product_price, product_quantity])
   res.json(rows)
})

// deletes a product based on its primary key.
app.delete('/products/:product_code', async (req, res) => {
  const {product_code} = req.params 
  const [rows] = await pool.query('DELETE FROM products WHERE product_code = ?', [product_code])
  res.json(rows)
})


// updates a product based on its primary key
app.patch('/products/:product_code', async (req, res) => {
  const { product_code } = req.params // identifies infor (when data has a placeholder )      
  const { product_price } = req.body  // new infor comes from 'req.body
  const [rows] = await pool.query('UPDATE products SET product_price = ? WHERE product_code = ?', [product_price, product_code])
  res.json(rows)
})

// Route path for 'users'
// returns all the users in the database.
app.get('/users', async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM users')
  res.json(rows)
})

// returns a single user based on its primary key.
app.get('/users/:id', async (req, res) => {
  const {id} = req.params
  const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [id])
  res.json(rows)
})

// inserts a new user within the database.
app.post('/users', async (req, res) => {
  const {email, first_name, last_name, password} = req.body
  const [rows] = await pool.query('INSERT INTO users (email, first_name, last_name, password) VALUES (?,?,?,?)', [email, first_name, last_name, password])
   res.json(rows)

})

// deletes a user based on its primary key.
app.delete('/users/:id', async (req, res) => {
  const {id} = req.params 
  const [rows] = await pool.query('DELETE FROM users WHERE id = ?', [id])
  res.json(rows)
})

app.listen(2002, ()=>{
  console.log('http://localhost:2002')
})


