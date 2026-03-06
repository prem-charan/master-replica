import mysql from 'mysql2/promise';
import "dotenv/config";

export let master_connection;
export let replica_connection;

const db_startup = async () => {
    try {
        master_connection = await mysql.createConnection({
            host: '127.0.0.1',
            user: 'root',
            password: process.env.MASTER_DB_PASSWORD,
            database: 'test',
            port: 3306
        })
        console.log("master online");
    
        replica_connection = await mysql.createConnection({
            host: '127.0.0.1',
            user: 'root',
            password: '',
            database: 'test',
            port: 3307
        })
        console.log("replica online");
    } catch(err) {
        console.log("db startup failed");
    }
}

export default db_startup;
// await master_connection.end();
// await replica_connection.end();
