# API Documentation for Real Estate Listing Platform

Base URL: `/api/dynamic/:projectId`

## User Endpoints

### `GET /user`
Returns all User records.

**Response (200 OK):**
```json
[
  {
    "id": "uuid-string",
    "username": "username_value",
    "email": "email_value",
    "passwordHash": "passwordHash_value",
    "role": "role_value",
    "createdAt": "createdAt_value",
    "updatedAt": "updatedAt_value"
  }
]
```

### `POST /user`
Creates a new User record.

**Request Body:**
```json
{
  "username": "username_value",
  "email": "email_value",
  "passwordHash": "passwordHash_value",
  "role": "role_value",
  "createdAt": "createdAt_value",
  "updatedAt": "updatedAt_value"
}
```

**Response (201 Created):**
```json
{
  "id": "uuid-string",
  "username": "username_value",
  "email": "email_value",
  "passwordHash": "passwordHash_value",
  "role": "role_value",
  "createdAt": "createdAt_value",
  "updatedAt": "updatedAt_value"
}
```

### `PUT /user/:id`
Updates an existing User record.

**Request Body:**
```json
{
  "username": "username_value",
  "email": "email_value",
  "passwordHash": "passwordHash_value",
  "role": "role_value",
  "createdAt": "createdAt_value",
  "updatedAt": "updatedAt_value"
}
```

**Response (200 OK):**
```json
{
  "id": "uuid-string",
  "username": "username_value",
  "email": "email_value",
  "passwordHash": "passwordHash_value",
  "role": "role_value",
  "createdAt": "createdAt_value",
  "updatedAt": "updatedAt_value"
}
```

### `DELETE /user/:id`
Deletes a User record.

**Response (200 OK):**
```json
{
  "success": true
}
```

---

## Property Endpoints

### `GET /property`
Returns all Property records.

**Response (200 OK):**
```json
[
  {
    "id": "uuid-string",
    "address": "address_value",
    "city": "city_value",
    "state": "state_value",
    "zipCode": "zipCode_value",
    "country": "country_value",
    "latitude": 0,
    "longitude": 0,
    "propertyType": "propertyType_value",
    "bedrooms": 0,
    "bathrooms": 0,
    "squareFootage": 0,
    "lotSize": 0,
    "yearBuilt": 0,
    "createdAt": "createdAt_value",
    "updatedAt": "updatedAt_value"
  }
]
```

### `POST /property`
Creates a new Property record.

**Request Body:**
```json
{
  "address": "address_value",
  "city": "city_value",
  "state": "state_value",
  "zipCode": "zipCode_value",
  "country": "country_value",
  "latitude": 0,
  "longitude": 0,
  "propertyType": "propertyType_value",
  "bedrooms": 0,
  "bathrooms": 0,
  "squareFootage": 0,
  "lotSize": 0,
  "yearBuilt": 0,
  "createdAt": "createdAt_value",
  "updatedAt": "updatedAt_value"
}
```

**Response (201 Created):**
```json
{
  "id": "uuid-string",
  "address": "address_value",
  "city": "city_value",
  "state": "state_value",
  "zipCode": "zipCode_value",
  "country": "country_value",
  "latitude": 0,
  "longitude": 0,
  "propertyType": "propertyType_value",
  "bedrooms": 0,
  "bathrooms": 0,
  "squareFootage": 0,
  "lotSize": 0,
  "yearBuilt": 0,
  "createdAt": "createdAt_value",
  "updatedAt": "updatedAt_value"
}
```

### `PUT /property/:id`
Updates an existing Property record.

**Request Body:**
```json
{
  "address": "address_value",
  "city": "city_value",
  "state": "state_value",
  "zipCode": "zipCode_value",
  "country": "country_value",
  "latitude": 0,
  "longitude": 0,
  "propertyType": "propertyType_value",
  "bedrooms": 0,
  "bathrooms": 0,
  "squareFootage": 0,
  "lotSize": 0,
  "yearBuilt": 0,
  "createdAt": "createdAt_value",
  "updatedAt": "updatedAt_value"
}
```

**Response (200 OK):**
```json
{
  "id": "uuid-string",
  "address": "address_value",
  "city": "city_value",
  "state": "state_value",
  "zipCode": "zipCode_value",
  "country": "country_value",
  "latitude": 0,
  "longitude": 0,
  "propertyType": "propertyType_value",
  "bedrooms": 0,
  "bathrooms": 0,
  "squareFootage": 0,
  "lotSize": 0,
  "yearBuilt": 0,
  "createdAt": "createdAt_value",
  "updatedAt": "updatedAt_value"
}
```

### `DELETE /property/:id`
Deletes a Property record.

**Response (200 OK):**
```json
{
  "success": true
}
```

---

## Listing Endpoints

### `GET /listing`
Returns all Listing records.

**Response (200 OK):**
```json
[
  {
    "id": "uuid-string",
    "propertyId": "propertyId_value",
    "agentId": "agentId_value",
    "title": "title_value",
    "description": "description_value",
    "price": 0,
    "currency": "currency_value",
    "listingType": "listingType_value",
    "status": "status_value",
    "createdAt": "createdAt_value",
    "updatedAt": "updatedAt_value",
    "publishedAt": "publishedAt_value"
  }
]
```

### `POST /listing`
Creates a new Listing record.

**Request Body:**
```json
{
  "propertyId": "propertyId_value",
  "agentId": "agentId_value",
  "title": "title_value",
  "description": "description_value",
  "price": 0,
  "currency": "currency_value",
  "listingType": "listingType_value",
  "status": "status_value",
  "createdAt": "createdAt_value",
  "updatedAt": "updatedAt_value",
  "publishedAt": "publishedAt_value"
}
```

**Response (201 Created):**
```json
{
  "id": "uuid-string",
  "propertyId": "propertyId_value",
  "agentId": "agentId_value",
  "title": "title_value",
  "description": "description_value",
  "price": 0,
  "currency": "currency_value",
  "listingType": "listingType_value",
  "status": "status_value",
  "createdAt": "createdAt_value",
  "updatedAt": "updatedAt_value",
  "publishedAt": "publishedAt_value"
}
```

### `PUT /listing/:id`
Updates an existing Listing record.

**Request Body:**
```json
{
  "propertyId": "propertyId_value",
  "agentId": "agentId_value",
  "title": "title_value",
  "description": "description_value",
  "price": 0,
  "currency": "currency_value",
  "listingType": "listingType_value",
  "status": "status_value",
  "createdAt": "createdAt_value",
  "updatedAt": "updatedAt_value",
  "publishedAt": "publishedAt_value"
}
```

**Response (200 OK):**
```json
{
  "id": "uuid-string",
  "propertyId": "propertyId_value",
  "agentId": "agentId_value",
  "title": "title_value",
  "description": "description_value",
  "price": 0,
  "currency": "currency_value",
  "listingType": "listingType_value",
  "status": "status_value",
  "createdAt": "createdAt_value",
  "updatedAt": "updatedAt_value",
  "publishedAt": "publishedAt_value"
}
```

### `DELETE /listing/:id`
Deletes a Listing record.

**Response (200 OK):**
```json
{
  "success": true
}
```

---

## Favorite Endpoints

### `GET /favorite`
Returns all Favorite records.

**Response (200 OK):**
```json
[
  {
    "id": "uuid-string",
    "userId": "userId_value",
    "listingId": "listingId_value",
    "createdAt": "createdAt_value"
  }
]
```

### `POST /favorite`
Creates a new Favorite record.

**Request Body:**
```json
{
  "userId": "userId_value",
  "listingId": "listingId_value",
  "createdAt": "createdAt_value"
}
```

**Response (201 Created):**
```json
{
  "id": "uuid-string",
  "userId": "userId_value",
  "listingId": "listingId_value",
  "createdAt": "createdAt_value"
}
```

### `PUT /favorite/:id`
Updates an existing Favorite record.

**Request Body:**
```json
{
  "userId": "userId_value",
  "listingId": "listingId_value",
  "createdAt": "createdAt_value"
}
```

**Response (200 OK):**
```json
{
  "id": "uuid-string",
  "userId": "userId_value",
  "listingId": "listingId_value",
  "createdAt": "createdAt_value"
}
```

### `DELETE /favorite/:id`
Deletes a Favorite record.

**Response (200 OK):**
```json
{
  "success": true
}
```

---

## ListingImage Endpoints

### `GET /listingimage`
Returns all ListingImage records.

**Response (200 OK):**
```json
[
  {
    "id": "uuid-string",
    "listingId": "listingId_value",
    "url": "url_value",
    "altText": "altText_value",
    "isPrimary": false,
    "order": 0
  }
]
```

### `POST /listingimage`
Creates a new ListingImage record.

**Request Body:**
```json
{
  "listingId": "listingId_value",
  "url": "url_value",
  "altText": "altText_value",
  "isPrimary": false,
  "order": 0
}
```

**Response (201 Created):**
```json
{
  "id": "uuid-string",
  "listingId": "listingId_value",
  "url": "url_value",
  "altText": "altText_value",
  "isPrimary": false,
  "order": 0
}
```

### `PUT /listingimage/:id`
Updates an existing ListingImage record.

**Request Body:**
```json
{
  "listingId": "listingId_value",
  "url": "url_value",
  "altText": "altText_value",
  "isPrimary": false,
  "order": 0
}
```

**Response (200 OK):**
```json
{
  "id": "uuid-string",
  "listingId": "listingId_value",
  "url": "url_value",
  "altText": "altText_value",
  "isPrimary": false,
  "order": 0
}
```

### `DELETE /listingimage/:id`
Deletes a ListingImage record.

**Response (200 OK):**
```json
{
  "success": true
}
```

---

