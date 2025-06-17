const Pool = require('pg').Pool;
const pool = new Pool({
    user: "postgres",
    password: "pgadmin",
    database: "e_commerce_app",
    host: "localhost",
    port: 5432
});

module.exports = pool;