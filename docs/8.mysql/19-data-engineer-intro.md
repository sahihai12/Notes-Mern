---
id: data-engineer-intro
title: ETL & Data Warehousing
---

# ETL & Data Warehousing

> As a MERN developer, you work with "Transactional" data (Real-time). But for big businesses, we need "Analytical" data (Historical). This is where Data Warehousing comes in.

## 1. What is ETL? (Extract, Transform, Load)
ETL is the process of moving data from your app's database to a Data Warehouse.

```mermaid
graph LR
    A[MERN App DB] -- Extract --> B[Raw Data]
    B -- Transform --> C[Cleaned Data]
    C -- Load --> D[(Data Warehouse)]
```

## 2. Medallion Architecture: The Layers
Modern data engineers divide the journey of data into three layers:

- **Bronze (Raw):** Stores data exactly as it looks in the source (Messy, duplicates, errors).
- **Silver (Cleaned):** Data is filtered, formatted, and joined (Duplicates removed, dates standardized).
- **Gold (Aggregated):** Business-ready data (e.g., "Monthly Sales per Region"). This is what the CEO sees in a dashboard.

### Real-World Example: Tracking an Order

Let's see how a single order dataset changes across our data warehouse:

#### 1. Bronze Layer (The Messy Reality)
This reflects exactly what came out of the MERN app's API. Note the bad date format and missing user info.
```json
// Table: raw_orders
{
  "order_id": "ORD-123",
  "cust_name": "sahil P",
  "price": "500.00", 
  "dt": "19-04-26", // Bad format
  "status": null    // Missing value
}
```

#### 2. Silver Layer (The Clean Truth)
We have cleaned the data: fixed the date, handled the NULL status, and capitalized the name properly.
```json
// Table: dim_orders
{
  "order_id": 123,
  "customer_name": "Sahil Prajapati",
  "total_amount": 500.00,
  "order_date": "2026-04-19",
  "status": "COMPLETED" // Defaulted from NULL
}
```

#### 3. Gold Layer (The Business Value)
We no longer look at individual orders. We look at **money**. This is joined with other tables to see total profit.
```json
// Table: fact_sales_analytics
{
  "month": "April 2026",
  "total_revenue": 150000.00,
  "total_orders": 300,
  "top_region": "Mumbai"
}
```

## 3. Data Architectures: Star vs. Snowflake
### Table-Level Example: Star vs. Snowflake

Imagine we are tracking **Sales**.

#### 1. Star Schema (Flat Dimensions)
Everything about a product is in ONE table. It's fast because there are fewer joins.
- **Fact Table:** `Sales` (sales_id, product_id, amount)
- **Dimension Table:** `Products` (product_id, product_name, **category_name**, **brand_name**)

```mermaid
graph TD
    Fact[Sales Fact] --- Dim1[Products Dim]
    Fact --- Dim2[Customers Dim]
    Fact --- Dim3[Time Dim]
```

#### 2. Snowflake Schema (Normalized Dimensions)
The `Products` table is split further to save space (Normalization). It's slower because it needs more joins.
- **Fact Table:** `Sales` (sales_id, product_id, amount)
- **Dimension Table:** `Products` (product_id, product_name, **category_id**)
- **Sub-Dimension:** `Categories` (category_id, **category_name**)
- **Sub-Dimension:** `Brands` (brand_id, **brand_name**)

```mermaid
graph TD
    Fact[Sales Fact] --- Dim1[Products Dim]
    Dim1 --- SubDim1[Categories]
    Dim1 --- SubDim2[Brands]
    Fact --- Dim2[Customers Dim]
    Fact --- Dim3[Time Dim]
```

---

## 💡 Topic-Wise Interview Prep

### Q1: What is the difference between OLTP and OLAP?
**Answer:** **OLTP** (Online Transaction Processing) is for real-time app data (like MySQL used in MERN). **OLAP** (Online Analytical Processing) is for historical analysis (like Data Warehouses). OLTP is optimized for writes; OLAP is optimized for huge complex reads.

### Q2: Why do we need a "Silver" layer?
**Answer:** Raw data (Bronze) is often unreliable. It might have inconsistent dates, cancelled orders, or test data. The Silver layer "cleans" this so that the reports produced in the Gold layer are 100% accurate.

---

**Next Step:** [Final MySQL Interview Masterclass](./20-interview-masterclass.md)
