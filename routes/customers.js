// Import Express framework for creating routers and handling HTTP requests
import express from "express";
// Import the database connection from the db.js file
import db from "../db.js";
// Create a new Express router instance for handling customer-related routes
const router = express.Router();//number of end points
/**
 * GET /customers
 * Retrieve all customers from the database
 */
// Define GET route handler for the root path
router.get("/", (req, res) => { //read data
  // SQL query to select all records from the customers table
  const query = "select * from customers"; // declaration
  // Execute the database query
  db.query(query, (err, result) => {// use query
    // Check if the query execution resulted in an error
    if (err) {
      // Log the error details to the console
      console.error("Error fetching customers:", err);
      // Send error response with 500 status code (internal server error)
      return res.status(500).json(
        {
             error: "Failed to fetch customers" 
        }
    );
    }
    // Send the query results as JSON response to the client
    return res.status(200).json(result);
  });
});


// Export the router to be used in the main application file
export default router; // for export router for use in any place