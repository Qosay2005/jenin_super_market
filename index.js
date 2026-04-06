// Import Express framework for building web server
import express from "express";
// Import CORS middleware to allow cross-origin requests
import cors from "cors";

// Import customer routes (currently commented out because database is not available)
import customerRouter from "./routes/customers.js";
import employeeRouter from "./routes/employees.js";
import categoryRouter from "./routes/categories.js";
import discountRouter from "./routes/discounts.js";
import paymentRouter from "./routes/payments.js";
import productRouter from "./routes/products.js";
import purchaseRouter from "./routes/purchases.js";
import saledetailsRouter  from "./routes/sale-details.js";
import salesRouter  from "./routes/sales.js";
import suppliersRouter  from "./routes/suppliers.js";
// Create an Express application instance
const app = express();

// Set the port from environment variable or default to 3000
const PORT =  3000;
// Configure middleware (request processing functions that run before routes)
// Enable CORS to allow requests from any origin
app.use(cors());

// Enable parsing of JSON request bodies
app.use(express.json());

// Serve static files from the public folder
//app.use(express.static("public"));

// Configure routes (API endpoints)

// Customer routes are commented out until database is available
app.use("/customers", customerRouter);
app.use("/employees", employeeRouter);
app.use("/categories",categoryRouter);
app.use("/discounts",discountRouter);
app.use("/payments",paymentRouter);
app.use("/products",productRouter);
app.use("/purchases",purchaseRouter);
app.use("/sale-details",saledetailsRouter);
app.use("/sales",salesRouter);
app.use("/suppliers",suppliersRouter);
// /  
// / -> /customers/
// Start the Express server and listen for incoming requests
app.listen(PORT, () => {
  // Log message to console when server successfully starts
  console.log(`Server is running on port ${PORT}`);
});
export default app;