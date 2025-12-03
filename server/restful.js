 
 

const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const {Pool} = require("pg");

const app = express();
app.use(bodyParser.json());
app.use(cors());



 

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'assignment2',
    password: 'password',
    port: 5432,
});

 


 
app.use(express.json());

 
app.get("/api/products", async (req, res) => {
    try {
 
        const result = await pool.query("SELECT * FROM products ORDER BY id ASC");

 
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: "Database error" }); 
    }
});

 
app.get("/api/products/:id", async (req, res) => {
    try {
        const { id } = req.params; 

 
        const result = await pool.query("SELECT * FROM products WHERE id = $1", [id]);

        if (result.rows.length === 0)
            return res.status(404).json({ error: "Product not found" });

 
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: "Database error" });
    }
});

 
app.post("/api/products", async (req, res) => {
    try {
        const { name, price } = req.body; 

 
        if (!name || !price)
            return res.status(400).json({ error: "Invalid input" });

 
        const result = await pool.query( 
            "INSERT INTO products (name, price) VALUES ($1, $2) RETURNING *", 
 
            [name, price] 
        );

 
        res.status(201).json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: "Database error" });
    }
});

 
app.put("/api/products/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { name, price } = req.body;

 
        const result = await pool.query(
            "UPDATE products SET name = COALESCE($1, name), price = COALESCE($2, price) WHERE id = $3 RETURNING *",
            [name, price, id] 
 
        );

        if (result.rows.length === 0)
            return res.status(404).json({ error: "Product not found" });

 
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: "Database error" });
    }
});

 
app.delete("/api/products/:id", async (req, res) => {
    try {
        const { id } = req.params;

 
        const result = await pool.query("DELETE FROM products WHERE id = $1 RETURNING *", [id]);

        if (result.rows.length === 0)
            return res.status(404).json({ error: "Product not found" });

 
        res.json({ message: "Product deleted" });
    } catch (err) {
        res.status(500).json({ error: "Database error" });
    }
});

app.get("/api/customers", async (req, res) => {
    try {

        const result = await pool.query("SELECT * FROM customers ORDER BY id ASC");


        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: "Database error" });
    }
});

 
app.get("/api/customers/:id", async (req, res) => {
    try {
        const { id } = req.params; 

 
        const result = await pool.query("SELECT * FROM customers WHERE id = $1", [id]);

        if (result.rows.length === 0)
            return res.status(404).json({ error: "Product not found" });

 
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: "Database error" });
    }
});


app.post('/api/customers', async (req,res)=>{
    const {name,number} = req.body;
    if(!name || !number) return res.status(400).json({error:'name + number required'});
    const rows = await pool.query(
        'INSERT INTO customers(name,number) VALUES($1,$2) RETURNING *',
        [name,number]
    );
    res.status(201).json(rows[0]);
});

 
app.put("/api/customers/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { name, number } = req.body;

 
        const result = await pool.query(
            "UPDATE customers SET name = COALESCE($1, name), number = COALESCE($2, number) WHERE id = $3 RETURNING *",
            [name, number, id] 
 
        );

        if (result.rows.length === 0)
            return res.status(404).json({ error: "Product not found" });

 
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: "Database error" });
    }
});

 
app.delete("/api/customers/:id", async (req, res) => {
    try {
        const { id } = req.params;

 
        const result = await pool.query("DELETE FROM customers WHERE id = $1 RETURNING *", [id]);

        if (result.rows.length === 0)
            return res.status(404).json({ error: "Product not found" });

 
        res.json({ message: "Product deleted" });
    } catch (err) {
        res.status(500).json({ error: "Database error" });
    }
});

app.get("/api/employees", async (req, res) => {
    try {
 
        const result = await pool.query("SELECT * FROM employees ORDER BY id ASC");

 
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: "Database error" }); 
    }
});

 
app.get("/api/employees/:id", async (req, res) => {
    try {
        const { id } = req.params; 

 
        const result = await pool.query("SELECT * FROM employees WHERE id = $1", [id]);

        if (result.rows.length === 0)
            return res.status(404).json({ error: "Product not found" });

 
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: "Database error" });
    }
});

 
app.post("/api/employees", async (req, res) => {
    try {
        const { name, status } = req.body; 

 
        if (!name || !status)
            return res.status(400).json({ error: "Invalid input" });

 
        const result = await pool.query( 
            "INSERT INTO employees (name, status) VALUES ($1, $2) RETURNING *", 
 
            [name, status] 
        );

 
        res.status(201).json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: "Database error" });
    }
});

 
app.put("/api/employees/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { name, status } = req.body;

 
        const result = await pool.query(
            "UPDATE employees SET name = COALESCE($1, name), price = COALESCE($2, price) WHERE id = $3 RETURNING *",
            [name, status, id] 
 
        );

        if (result.rows.length === 0)
            return res.status(404).json({ error: "Product not found" });

 
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: "Database error" });
    }
});

 
app.delete("/api/employees/:id", async (req, res) => {
    try {
        const { id } = req.params;

 
        const result = await pool.query("DELETE FROM employees WHERE id = $1 RETURNING *", [id]);

        if (result.rows.length === 0)
            return res.status(404).json({ error: "Product not found" });

 
        res.json({ message: "Product deleted" });
    } catch (err) {
        res.status(500).json({ error: "Database error" });
    }
});
 
app.get("/api/orders/:id", async (req, res) => {
    try {
        const { id } = req.params; 

 
        const result = await pool.query("SELECT * FROM orders WHERE id = $1", [id]);

        if (result.rows.length === 0)
            return res.status(404).json({ error: "Product not found" });

 
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err });
    }
});

 
app.post("/api/orders", async (req, res) => {
    try {
        const {customerid, productid } = req.body; 

 
        if (!customerid || !productid)
            return res.status(400).json({ error: "Invalid input" });
        const total= 5;
 
        const result = await pool.query( 
            "INSERT INTO orders (productid, customerid, total) VALUES ($1, $2, $3) RETURNING *", 
 
            [productid, customerid, total] 
        );

 
        res.status(201).json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: "Database error" });
    }
});

 
app.put("/api/orders/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { customerid, productid } = req.body;

 
        const result = await pool.query(
            "UPDATE orders SET customerid = COALESCE($1, customerid), productid = COALESCE($2, productid) WHERE id = $3 RETURNING *",
            [customerid, productid, id] 
 
        );

        if (result.rows.length === 0)
            return res.status(404).json({ error: "Product not found" });

 
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: "Database error" });
    }
});

 
app.delete("/api/orders/:id", async (req, res) => {
    try {
        const { id } = req.params;

 
        const result = await pool.query("DELETE FROM orders WHERE id = $1 RETURNING *", [id]);

        if (result.rows.length === 0)
            return res.status(404).json({ error: "Product not found" });

 
        res.json({ message: "Product deleted" });
    } catch (err) {
        res.status(500).json({ error: "Database error" });
    }
});
 
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});