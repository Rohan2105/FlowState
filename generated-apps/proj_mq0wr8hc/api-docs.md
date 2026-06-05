# API Documentation for SaaS CRM Pro

Base URL: `/api/dynamic/:projectId`

## Client Endpoints

### `GET /client`
Returns all Client records.

**Response (200 OK):**
```json
[
  {
    "name": "name_value",
    "revenue": 0
  }
]
```

### `POST /client`
Creates a new Client record.

**Request Body:**
```json
{
  "name": "name_value",
  "revenue": 0
}
```

**Response (201 Created):**
```json
{
  "name": "name_value",
  "revenue": 0
}
```

### `PUT /client/:id`
Updates an existing Client record.

**Request Body:**
```json
{
  "name": "name_value",
  "revenue": 0
}
```

**Response (200 OK):**
```json
{
  "name": "name_value",
  "revenue": 0
}
```

### `DELETE /client/:id`
Deletes a Client record.

**Response (200 OK):**
```json
{
  "success": true
}
```

---

## Lead Endpoints

### `GET /lead`
Returns all Lead records.

**Response (200 OK):**
```json
[
  {
    "email": "email_value"
  }
]
```

### `POST /lead`
Creates a new Lead record.

**Request Body:**
```json
{
  "email": "email_value"
}
```

**Response (201 Created):**
```json
{
  "email": "email_value"
}
```

### `PUT /lead/:id`
Updates an existing Lead record.

**Request Body:**
```json
{
  "email": "email_value"
}
```

**Response (200 OK):**
```json
{
  "email": "email_value"
}
```

### `DELETE /lead/:id`
Deletes a Lead record.

**Response (200 OK):**
```json
{
  "success": true
}
```

---

