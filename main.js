import express from "express";
import db_startup, {master_connection, replica_connection} from "./db.js";

const app = express();
app.use(express.json());
await db_startup();

// post requests goes to master db instance
app.post('/users', async (req, res) => {
    try {
        const {name} = req.body;
        const [result] = await master_connection.execute(
            'INSERT INTO users (name) VALUES (?)',
            [name]
        );
        console.log(result);

        res.status(201).json({
            message: "user created on master",
            userId: result.insertId
        });
    } catch(err) {
        res.status(500).json({message: err.message});
    }
})

// get requests goes to replica db instance - standard binary log replication
app.get('/users', async (req, res) => {
    try {
        const [rows] = await replica_connection.execute(
            'SELECT * FROM users'
        );
        res.json(rows);
    } catch(err) {
        res.status(500).json({message: err.message});
    }
})

app.listen(process.env.PORT, () => {console.log("app running on port 3000")});