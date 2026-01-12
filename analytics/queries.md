## Revenue Over Time
Aggregation: group orders by date and sum (price * quantity)

Equivalent SQL:
SELECT date, SUM(price * quantity)
FROM orders
GROUP BY date;

---

## Sales by Product
Aggregation: count total quantity sold per product

Equivalent SQL:
SELECT product, SUM(quantity)
FROM orders
GROUP BY product;

---

## Sales by Category
Category inferred using GenAI extracted features.

Equivalent SQL:
SELECT category, COUNT(*)
FROM enriched_products
GROUP BY category;
