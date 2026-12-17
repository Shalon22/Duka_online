// this is the file that will create our connection pool
// this is the file that will create our connection pool
import pg from "pg";
import dotenv from "dotenv";
import chalk from "chalk";


dotenv.config();

const { Pool } = pg;

// declare and initialize our connection pool
const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  port: process.env.DB_PORT || 3001,//5432
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

// successful connection
pool.on("connect", () => {
  console.log(chalk.green("Connection successful!"));
});
// if we get an error
pool.on("error", () => {
  console.log(chalk.red("Conction failed Error!!"))
})
export default pool