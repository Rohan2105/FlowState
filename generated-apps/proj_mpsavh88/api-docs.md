# API Documentation for GeneratedApp

Base URL: `/api/dynamic/:projectId`

## InventoryItem Endpoints

### `GET /inventoryitem`
Returns all InventoryItem records.

**Response (200 OK):**
```json
[
  {
    "name": "name_value",
    "quantity": 0,
    "sku": "sku_value"
  }
]
```

### `POST /inventoryitem`
Creates a new InventoryItem record.

**Request Body:**
```json
{
  "name": "name_value",
  "quantity": 0,
  "sku": "sku_value"
}
```

**Response (201 Created):**
```json
{
  "name": "name_value",
  "quantity": 0,
  "sku": "sku_value"
}
```

### `PUT /inventoryitem/:id`
Updates an existing InventoryItem record.

**Request Body:**
```json
{
  "name": "name_value",
  "quantity": 0,
  "sku": "sku_value"
}
```

**Response (200 OK):**
```json
{
  "name": "name_value",
  "quantity": 0,
  "sku": "sku_value"
}
```

### `DELETE /inventoryitem/:id`
Deletes a InventoryItem record.

**Response (200 OK):**
```json
{
  "success": true
}
```

---

