# API Documentation for Inventory Management App

Base URL: `/api/dynamic/:projectId`

## Product Endpoints

### `GET /product`
Returns all Product records.

**Response (200 OK):**
```json
[
  {
    "name": "name_value",
    "description": "description_value",
    "sku": "sku_value",
    "price": 0,
    "quantity": "quantity_value",
    "category": "category_value"
  }
]
```

### `POST /product`
Creates a new Product record.

**Request Body:**
```json
{
  "name": "name_value",
  "description": "description_value",
  "sku": "sku_value",
  "price": 0,
  "quantity": "quantity_value",
  "category": "category_value"
}
```

**Response (201 Created):**
```json
{
  "name": "name_value",
  "description": "description_value",
  "sku": "sku_value",
  "price": 0,
  "quantity": "quantity_value",
  "category": "category_value"
}
```

### `PUT /product/:id`
Updates an existing Product record.

**Request Body:**
```json
{
  "name": "name_value",
  "description": "description_value",
  "sku": "sku_value",
  "price": 0,
  "quantity": "quantity_value",
  "category": "category_value"
}
```

**Response (200 OK):**
```json
{
  "name": "name_value",
  "description": "description_value",
  "sku": "sku_value",
  "price": 0,
  "quantity": "quantity_value",
  "category": "category_value"
}
```

### `DELETE /product/:id`
Deletes a Product record.

**Response (200 OK):**
```json
{
  "success": true
}
```

---

