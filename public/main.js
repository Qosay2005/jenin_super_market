document.addEventListener("DOMContentLoaded", () => {
  if (document.querySelector(".customers-page")) {
    loadCustomers();
  }

  if (document.querySelector(".employees-page")) {
    loadEmployees();
  }

  if (document.querySelector(".categories-page")) {
    loadCategories();
  }

  if (document.querySelector(".discounts-page")) {
    loadDiscounts();
  }
  if(document.querySelector(".payments-page")){
    loadPayments();
  }
  if(document.querySelector(".products-page")){
    loadProducts();
  }
   
   if(document.querySelector(".purchases-page")){
    loadPurchases();
  }
   if(document.querySelector(".sale-details-page")){
    loadSaleDetails();
   }
   if(document.querySelector(".sales-page")){
    loadSales();
   }
   if(document.querySelector(".suppliers-page")){
    loadSuppliers();
   }

});


/*=================suppliers===============*/
function loadSuppliers() {
  fetch("http://localhost:3000/suppliers")
    .then(res => res.json()) // convert JSON to array of objects
    .then(data => fillSuppliersTable(data))
    .catch(err => console.error(err));
}

function fillSuppliersTable(suppliers) {
  const tableBody = document.querySelector("tbody");
  if (!tableBody) return;

  tableBody.innerHTML = ""; // empty table body

  suppliers.forEach(supplier => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${supplier.supplier_id}</td>
      <td>${supplier.supplier_name}</td>
      <td>${supplier.phone_number}</td>
      <td>${supplier.email}</td>
      <td>${supplier.address}</td>
    `;

    tableBody.appendChild(row);
  });
}

/*==================sales===============*/
function loadSales() {
  fetch("http://localhost:3000/sales")
    .then(res => res.json()) // convert JSON to array of objects
    .then(data => fillSalesTable(data))
    .catch(err => console.error(err));
}

function fillSalesTable(sales) {
  const tableBody = document.querySelector("tbody");
  if (!tableBody) return;

  tableBody.innerHTML = ""; // empty table body

  sales.forEach(sale => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${sale.sale_id}</td>
      <td>${sale.sale_date.split("T")[0]}</td>
      <td>${sale.total_price}</td>
      <td>${sale.customer_id}</td>
      <td>${sale.employee_id}</td>
    `;

    tableBody.appendChild(row);
  });
}

/*==================sale-details====================*/
function loadSaleDetails() {
  fetch("http://localhost:3000/sale-details")
    .then(res => res.json()) // convert JSON to array of objects
    .then(data => fillSaleDetailsTable(data))
    .catch(err => console.error(err));
}

function fillSaleDetailsTable(saleDetails) {
  const tableBody = document.querySelector("tbody");
  if (!tableBody) return;

  tableBody.innerHTML = ""; // empty table body

  saleDetails.forEach(detail => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${detail.sale_detail_id}</td>
      <td>${detail.sale_id}</td>
      <td>${detail.product_id}</td>
      <td>${detail.quantity}</td>
      <td>${detail.price}</td>
    `;

    tableBody.appendChild(row);
  });
}

/*=================purchases=============*/
function loadPurchases() {
  fetch("http://localhost:3000/purchases")
    .then(res => res.json()) // convert JSON to array of objects
    .then(data => fillPurchasesTable(data))
    .catch(err => console.error(err));
}

function fillPurchasesTable(purchases) {
  const tableBody = document.querySelector("tbody");
  if (!tableBody) return;

  tableBody.innerHTML = ""; // empty table body

  purchases.forEach(purchase => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${purchase.purchase_id}</td>
      <td>${purchase.supplier_id}</td>
      <td>${purchase.purchase_date.split("T")[0]}</td>
      <td>${purchase.total_cost}</td>
      <td>${purchase.employee_id}</td>
    `;

    tableBody.appendChild(row);
  });
}

/*====================products===============*/
function loadProducts() {
  fetch("http://localhost:3000/products")
    .then(res => res.json()) // convert JSON to array of objects
    .then(data => fillProductsTable(data))
    .catch(err => console.error(err));
}

function fillProductsTable(products) {
  const tableBody = document.querySelector("tbody");
  if (!tableBody) return;

  tableBody.innerHTML = ""; // empty table body

  products.forEach(product => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${product.product_id}</td>
      <td>${product.product_name}</td>
      <td>${product.product_price}</td>
      <td>${product.stock_quantity}</td>
      <td>${product.category_id}</td>
    `;

    tableBody.appendChild(row);
  });
}

/*=================payments=====================*/
function loadPayments() {
  fetch("http://localhost:3000/payments")
    .then(res => res.json()) // convert JSON to array of objects
    .then(data => fillPaymentsTable(data))
    .catch(err => console.error(err));
}

function fillPaymentsTable(payments) {
  const tableBody = document.querySelector("tbody");
  if (!tableBody) return;

  tableBody.innerHTML = ""; // empty table body

  payments.forEach(payment => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${payment.payment_id}</td>
      <td>${payment.sale_id}</td>
      <td>${payment.payment_method}</td>
      <td>${payment.amount}</td>
      <td>${payment.payment_date.split("T")[0]}</td>
    `;

    tableBody.appendChild(row);
  });
}


/* ================= DISCOUNTS ================= */

function loadDiscounts() {
  fetch("http://localhost:3000/discounts")
    .then(res => res.json())
    .then(data => fillDiscountsTable(data))
    .catch(err => console.error(err));
}

function fillDiscountsTable(discounts) {
  const tableBody = document.querySelector("tbody");
  if (!tableBody) return;

  tableBody.innerHTML = "";

  discounts.forEach(discount => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${discount.discount_id}</td>
      <td>${discount.discount_name}</td>
      <td>${discount.discount_percentage}%</td>
      <td>${discount.start_date.split("T")[0]}</td>
      <td>${discount.end_date.split("T")[0]}</td>
    `;
    tableBody.appendChild(row);
  });
}

/* ================= CATEGORIES ================= */

function loadCategories() {
  fetch("http://localhost:3000/categories")
    .then(res => res.json())
    .then(data => fillCategoriesTable(data))
    .catch(err => console.error(err));
}

function fillCategoriesTable(categories) {
  const tableBody = document.querySelector("tbody");
  if (!tableBody) return;

  tableBody.innerHTML = "";

  categories.forEach(category => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${category.category_id}</td>
      <td>${category.category_name}</td>
      <td>${category.description ?? ""}</td>
      <td>${category.aisle_number}</td>
      <td>${category.status}</td>
    `;
    tableBody.appendChild(row);
  });
}

/* ================= EMPLOYEES ================= */

function loadEmployees() {
  fetch("http://localhost:3000/employees")
    .then(res => res.json())
    .then(data => fillEmployeesTable(data))
    .catch(err => console.error(err));
}

function fillEmployeesTable(employees) {
  const tableBody = document.querySelector("tbody");
  if (!tableBody) return;

  tableBody.innerHTML = "";

  employees.forEach(employee => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${employee.employee_id}</td>
      <td>${employee.employee_name}</td>
      <td>${employee.position}</td>
      <td>${employee.salary}</td>
      <td>${employee.hire_date.split("T")[0]}</td>
    `;
    tableBody.appendChild(row);
  });
}

/* ================= CUSTOMERS ================= */

function loadCustomers() {
  fetch("http://localhost:3000/customers")
    .then(res => res.json())
    .then(data => fillTable(data))
    .catch(err => console.error(err));
}

function fillTable(customers) {
  const tableBody = document.querySelector("#customers tbody");
  if (!tableBody) return;

  tableBody.innerHTML = "";

  customers.forEach(customer => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${customer.customer_id}</td>
      <td>${customer.customer_name}</td>
      <td>${customer.phone_number}</td>
      <td>${customer.email}</td>
      <td>${customer.address}</td>
    `;
    tableBody.appendChild(row);
  });
}
