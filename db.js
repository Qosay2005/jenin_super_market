// Import mysql2 package to connect to MySQL database
import mysql from "mysql2";

// Database connection configuration object containing credentials and database name
const dbConfig = {
  host: "localhost", // MySQL server address
  user: "root", // MySQL username
  password: "0568673682", // MySQL password
  database: "jenin_super_market", // Database name to connect to
};

// Create a new MySQL connection using the configuration
const db = mysql.createConnection(dbConfig);

// Attempt to connect to the database
db.connect((err) => {
  // Check if connection failed
  if (err) {
    // Log error message and exit process if connection fails
    console.error("Database connection failed:", err.message);
    // Exit the process with error code 1
    return ;
  } else {
    // Log success message if connection is established
    console.log("Database connected successfully");
  }
});

// Export the database connection to be used in other files
export default db;