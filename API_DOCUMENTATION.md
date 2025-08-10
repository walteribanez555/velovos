# 🏨 MotelApp API Documentation

Welcome to the **MotelApp** API! 🎉 This cheeky little backend service is here to help you manage all things motel-related - from those tempting add-ons that guests just can't resist, to finding the perfect place to rest those weary heads.

## 🚀 Quick Start

**Base URL:** `http://localhost:3000` (or your configured host)

**API Version:** `1.0.0`

## ⭐ Favorites - Most Used Endpoints

### Health Check

```bash
GET /health
```

**Response:**

```json
{
  "success": true,
  "status": "healthy",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "environment": "development",
  "message": "Server is running"
}
```

### Get All Places

```bash
GET /api/places
```

### Get All Add-Ons

```bash
GET /api/adds-on
```

### Find Places Nearby

```bash
GET /api/places/location/nearby?lat=40.7128&long=-74.0060&radius=10
```

### Get Active Promotions

```bash
GET /api/adds-on/promotions/valid
```

### AI Recommendation

```bash
POST /api/places/ai/recommendation
```

**Request Body:**

```json
{
  "preferences": "I'm looking for a quiet motel near downtown with good WiFi",
  "budget": 150,
  "dates": "2024-02-15 to 2024-02-17"
}
```

---

## 📢 Adds-On Module

The Adds-On module handles all those irresistible extras that make a motel stay memorable - from midnight snacks to premium pillows!

### Base Path: `/api/adds-on`

#### 🆕 Create a New Add-On

```bash
POST /api/adds-on
```

**Request Body:**

```json
{
  "title": "Midnight Snack Pack",
  "subtitle": "Because hunger doesn't sleep!",
  "description": "A delicious assortment of snacks perfect for late-night cravings",
  "image": "https://example.com/snack-pack.jpg",
  "type": "service",
  "cta": "Order Now",
  "link": "https://example.com/order",
  "discount": 15,
  "valid_until": "2024-12-31T23:59:59.000Z",
  "is_active": true,
  "priority": 5,
  "target_audience": ["night-owls", "snack-lovers"],
  "tags": ["food", "late-night", "snacks"]
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "id": "ad_123456",
    "title": "Midnight Snack Pack",
    "subtitle": "Because hunger doesn't sleep!",
    "description": "A delicious assortment of snacks perfect for late-night cravings",
    "image": "https://example.com/snack-pack.jpg",
    "type": "service",
    "cta": "Order Now",
    "link": "https://example.com/order",
    "discount": 15,
    "valid_until": "2024-12-31T23:59:59.000Z",
    "created_at": "2024-01-15T10:30:00.000Z",
    "is_active": true,
    "priority": 5,
    "target_audience": ["night-owls", "snack-lovers"],
    "tags": ["food", "late-night", "snacks"],
    "isExpired": false,
    "hasDiscount": true
  }
}
```

#### 📋 Get All Add-Ons

```bash
GET /api/adds-on
```

**Query Parameters:**

- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)
- `type` (optional): Filter by type (`promotion`, `destination`, `service`, `special`)
- `is_active` (optional): Filter by active status (`true`/`false`)
- `min_priority` (optional): Minimum priority level
- `target_audience` (optional): Filter by target audience
- `tags` (optional): Filter by tags (comma-separated)
- `has_discount` (optional): Filter by discount availability (`true`/`false`)
- `not_expired` (optional): Filter out expired items (`true`/`false`)

**Response:**

```json
{
  "success": true,
  "data": [
    {
      "id": "ad_123456",
      "title": "Midnight Snack Pack",
      "subtitle": "Because hunger doesn't sleep!",
      "description": "A delicious assortment of snacks perfect for late-night cravings",
      "image": "https://example.com/snack-pack.jpg",
      "type": "service",
      "cta": "Order Now",
      "link": "https://example.com/order",
      "discount": 15,
      "valid_until": "2024-12-31T23:59:59.000Z",
      "created_at": "2024-01-15T10:30:00.000Z",
      "is_active": true,
      "priority": 5,
      "target_audience": ["night-owls", "snack-lovers"],
      "tags": ["food", "late-night", "snacks"],
      "isExpired": false,
      "hasDiscount": true
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "total_pages": 1
  }
}
```

#### 🔍 Get Add-On by ID

```bash
GET /api/adds-on/:id
```

**Response:**

```json
{
  "success": true,
  "data": {
    "id": "ad_123456",
    "title": "Midnight Snack Pack",
    "subtitle": "Because hunger doesn't sleep!",
    "description": "A delicious assortment of snacks perfect for late-night cravings",
    "image": "https://example.com/snack-pack.jpg",
    "type": "service",
    "cta": "Order Now",
    "link": "https://example.com/order",
    "discount": 15,
    "valid_until": "2024-12-31T23:59:59.000Z",
    "created_at": "2024-01-15T10:30:00.000Z",
    "is_active": true,
    "priority": 5,
    "target_audience": ["night-owls", "snack-lovers"],
    "tags": ["food", "late-night", "snacks"],
    "isExpired": false,
    "hasDiscount": true
  }
}
```

#### ✏️ Update Add-On

```bash
PUT /api/adds-on/:id
```

**Request Body:**

```json
{
  "title": "Premium Midnight Snack Pack",
  "discount": 20,
  "priority": 7
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "id": "ad_123456",
    "title": "Premium Midnight Snack Pack",
    "subtitle": "Because hunger doesn't sleep!",
    "description": "A delicious assortment of snacks perfect for late-night cravings",
    "image": "https://example.com/snack-pack.jpg",
    "type": "service",
    "cta": "Order Now",
    "link": "https://example.com/order",
    "discount": 20,
    "valid_until": "2024-12-31T23:59:59.000Z",
    "created_at": "2024-01-15T10:30:00.000Z",
    "is_active": true,
    "priority": 7,
    "target_audience": ["night-owls", "snack-lovers"],
    "tags": ["food", "late-night", "snacks"],
    "isExpired": false,
    "hasDiscount": true
  }
}
```

#### 🗑️ Delete Add-On

```bash
DELETE /api/adds-on/:id
```

**Response:**

```json
{
  "success": true,
  "message": "Add-on deleted successfully"
}
```

### 🔍 Advanced Queries

#### Get Add-Ons by Type

```bash
GET /api/adds-on/type/:type
```

#### Get Active Add-Ons Only

```bash
GET /api/adds-on/active/all
```

#### Get Add-Ons by Priority

```bash
GET /api/adds-on/priority/:minPriority
```

#### Search Add-Ons by Tags

```bash
GET /api/adds-on/tags/search?tags=food,late-night
```

#### Get Add-Ons by Target Audience

```bash
GET /api/adds-on/audience/:audience
```

#### Get Valid Promotions

```bash
GET /api/adds-on/promotions/valid
```

#### Get Add-Ons with Discounts

```bash
GET /api/adds-on/discounts/all
```

#### Get Top Priority Add-Ons

```bash
GET /api/adds-on/top/:limit
```

### ⚡ Status Management

#### Activate Add-On

```bash
PATCH /api/adds-on/:id/activate
```

#### Deactivate Add-On

```bash
PATCH /api/adds-on/:id/deactivate
```

---

## 🏠 Places Module

The Places module is your trusty guide to finding the perfect motel - whether you're looking for a cozy room with a view or a budget-friendly option that doesn't skimp on comfort!

### Base Path: `/api/places`

#### 🆕 Create a New Place

```bash
POST /api/places
```

**Request Body:**

```json
{
  "name": "Cozy Corner Motel",
  "lat": 40.7128,
  "long": -74.006,
  "summary": "A charming motel with vintage vibes and modern comforts",
  "prices": {
    "min": 89,
    "max": 199
  },
  "type_rooms": [
    {
      "name": "Standard Queen",
      "price": 89,
      "summary": "Comfortable queen bed with basic amenities"
    },
    {
      "name": "Deluxe King Suite",
      "price": 199,
      "summary": "Spacious king suite with premium amenities"
    }
  ],
  "tags": ["vintage", "cozy", "budget-friendly"],
  "image": "https://example.com/cozy-corner.jpg",
  "social_links": [
    {
      "name": "Instagram",
      "link": "https://instagram.com/cozycornermotel"
    },
    {
      "name": "Facebook",
      "link": "https://facebook.com/cozycornermotel"
    }
  ]
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "id": "place_123456",
    "name": "Cozy Corner Motel",
    "lat": 40.7128,
    "long": -74.006,
    "summary": "A charming motel with vintage vibes and modern comforts",
    "prices": {
      "min": 89,
      "max": 199
    },
    "type_rooms": [
      {
        "name": "Standard Queen",
        "price": 89,
        "summary": "Comfortable queen bed with basic amenities"
      },
      {
        "name": "Deluxe King Suite",
        "price": 199,
        "summary": "Spacious king suite with premium amenities"
      }
    ],
    "tags": ["vintage", "cozy", "budget-friendly"],
    "image": "https://example.com/cozy-corner.jpg",
    "social_links": [
      {
        "name": "Instagram",
        "link": "https://instagram.com/cozycornermotel"
      },
      {
        "name": "Facebook",
        "link": "https://facebook.com/cozycornermotel"
      }
    ],
    "created_at": "2024-01-15T10:30:00.000Z",
    "updated_at": "2024-01-15T10:30:00.000Z",
    "location": {
      "lat": 40.7128,
      "long": -74.006
    }
  }
}
```

#### 📋 Get All Places

```bash
GET /api/places
```

**Query Parameters:**

- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)
- `name` (optional): Search by name
- `tags` (optional): Filter by tags (comma-separated)
- `min_price` (optional): Minimum price
- `max_price` (optional): Maximum price
- `lat` (optional): Latitude for distance calculation
- `long` (optional): Longitude for distance calculation
- `radius` (optional): Search radius in kilometers
- `has_social_media` (optional): Filter by social media presence (`true`/`false`)
- `room_type` (optional): Filter by room type
- `sort_by` (optional): Sort field (`name`, `price`, `distance`, `created_at`)
- `sort_order` (optional): Sort order (`asc`, `desc`)

**Response:**

```json
{
  "success": true,
  "data": {
    "places": [
      {
        "id": "place_123456",
        "name": "Cozy Corner Motel",
        "lat": 40.7128,
        "long": -74.006,
        "summary": "A charming motel with vintage vibes and modern comforts",
        "prices": {
          "min": 89,
          "max": 199
        },
        "type_rooms": [
          {
            "name": "Standard Queen",
            "price": 89,
            "summary": "Comfortable queen bed with basic amenities"
          },
          {
            "name": "Deluxe King Suite",
            "price": 199,
            "summary": "Spacious king suite with premium amenities"
          }
        ],
        "tags": ["vintage", "cozy", "budget-friendly"],
        "image": "https://example.com/cozy-corner.jpg",
        "social_links": [
          {
            "name": "Instagram",
            "link": "https://instagram.com/cozycornermotel"
          },
          {
            "name": "Facebook",
            "link": "https://facebook.com/cozycornermotel"
          }
        ],
        "created_at": "2024-01-15T10:30:00.000Z",
        "updated_at": "2024-01-15T10:30:00.000Z",
        "location": {
          "lat": 40.7128,
          "long": -74.006
        }
      }
    ],
    "total": 1,
    "page": 1,
    "limit": 10,
    "total_pages": 1,
    "has_next": false,
    "has_prev": false
  }
}
```

#### 🔍 Get Place by ID

```bash
GET /api/places/:id
```

#### ✏️ Update Place

```bash
PUT /api/places/:id
```

#### 🗑️ Delete Place

```bash
DELETE /api/places/:id
```

### 🔍 Advanced Queries

#### Find Places by Location

```bash
GET /api/places/location/nearby?lat=40.7128&long=-74.0060&radius=10
```

#### Search Places by Tags

```bash
GET /api/places/tags/search?tags=vintage,cozy
```

#### Find Places by Price Range

```bash
GET /api/places/price/range?min_price=50&max_price=150
```

#### Search Places by Name

```bash
GET /api/places/search/name?name=cozy
```

#### Find Places with Specific Room Type

```bash
GET /api/places/room-type/Standard Queen
```

#### Find Places in Budget

```bash
GET /api/places/budget/100
```

#### Find Places with Social Media

```bash
GET /api/places/social-media/with
```

#### Get Places by Average Price

```bash
GET /api/places/price/average
```

#### Find Places Nearby

```bash
GET /api/places/nearby/5?lat=40.7128&long=-74.0060
```

### 🏠 Room Type Management

#### Add Room Type

```bash
POST /api/places/:id/room-types
```

**Request Body:**

```json
{
  "name": "Family Suite",
  "price": 249,
  "summary": "Perfect for families with 2 bedrooms and kitchenette"
}
```

#### Update Room Type

```bash
PUT /api/places/:id/room-types/:roomTypeId
```

#### Remove Room Type

```bash
DELETE /api/places/:id/room-types/:roomTypeId
```

### 📱 Social Link Management

#### Add Social Link

```bash
POST /api/places/:id/social-links
```

**Request Body:**

```json
{
  "name": "Twitter",
  "link": "https://twitter.com/cozycornermotel"
}
```

#### Update Social Link

```bash
PUT /api/places/:id/social-links/:socialLinkId
```

#### Remove Social Link

```bash
DELETE /api/places/:id/social-links/:socialLinkId
```

### 🏷️ Tag Management

#### Add Tag

```bash
POST /api/places/:id/tags
```

**Request Body:**

```json
{
  "tag": "pet-friendly"
}
```

#### Remove Tag

```bash
DELETE /api/places/:id/tags/:tag
```

---

## 🤖 AI-Enhanced Features

The MotelApp comes with some seriously smart AI features powered by Google's Vertex AI!

### AI Recommendation

```bash
POST /api/places/ai/recommendation
```

**Request Body:**

```json
{
  "preferences": "I'm looking for a quiet motel near downtown with good WiFi",
  "budget": 150,
  "dates": "2024-02-15 to 2024-02-17"
}
```

### AI Content Generation

```bash
POST /api/places/ai/generate
```

**Request Body:**

```json
{
  "type": "description",
  "place_name": "Cozy Corner Motel",
  "keywords": ["vintage", "cozy", "downtown"]
}
```

### AI Chat

```bash
POST /api/places/ai/chat
```

**Request Body:**

```json
{
  "message": "What's the best motel for a romantic weekend?",
  "context": "Looking for something special"
}
```

### AI Search

```bash
POST /api/places/ai/search
```

**Request Body:**

```json
{
  "query": "Find me a motel with a pool and free breakfast under $100"
}
```

### Local Recommendations

```bash
POST /api/places/recommendations/local
```

**Request Body:**

```json
{
  "prompt": "I'm in downtown and need a place to stay tonight",
  "limit": 5
}
```

---

## 🔧 Error Handling

The API returns consistent error responses with the following structure:

```json
{
  "success": false,
  "error": "Error message",
  "details": "Additional error details (in development)",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### Common HTTP Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `404` - Not Found
- `500` - Internal Server Error

---

## 🔐 CORS Configuration

The API is configured to allow all origins with the following settings:

- **Allowed Origins:** All origins (`*`)
- **Allowed Methods:** GET, POST, PUT, DELETE, PATCH, OPTIONS
- **Allowed Headers:** Origin, X-Requested-With, Content-Type, Accept, Authorization, X-API-Key
- **Credentials:** Enabled

---

## 📝 Data Types

### Add-On Types

- `promotion` - Special offers and deals
- `destination` - Location-based recommendations
- `service` - Additional services
- `special` - Limited-time specials

### Room Types

```json
{
  "name": "string",
  "price": "number",
  "summary": "string"
}
```

### Social Links

```json
{
  "name": "string",
  "link": "string"
}
```

### Location

```json
{
  "lat": "number",
  "long": "number"
}
```

---

## 🚀 Getting Started

1. **Clone the repository**
2. **Install dependencies:** `npm install`
3. **Set up environment variables** (see `.env.example`)
4. **Start the server:** `npm start`
5. **Test the API:** Visit `http://localhost:3000/health`

---

## 🎯 That's All, Folks!

You're now ready to build the next great motel booking experience! 🏨✨

For more information, check out the project documentation or reach out to the development team. Happy coding! 🚀
