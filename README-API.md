## user
{
    ##signup / register
    POST http://localhost:5000/api/auth/register
    Content-Type: application/json
    Body:
    {
        "name": "Dhinakaran",
        "email": "dhinakaran1845@gmail.com",
        "password": "secret123"
    }

    ## signin / login
    POST http://localhost:5000/api/auth/login
    Content-Type: application/json
    Body:
    {
        "email": "dhinakaran1845@gmail.com",
        "password": "secret123"
    }

    ## Test Protected Profile Route:
    GET http://localhost:5000/api/auth/profile
    Headers:
    Authorization: eeyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2ODdiZGQyY2QzMDg3Y2I5YWRiNWRiYzQiLCJpYXQiOjE3NTMzNDIzODEsImV4cCI6MTc1Mzk0NzE4MX0.6Li-w3nEBwsGPQaGwYWU8de9lB7qoxqKxSl0coo9cAM

    ## send otp
    POST http://localhost:5000/api/auth/send-otp
    Content-Type: application/json
    Body:
    {
        "email": "dhinakaran1845@gmail.com"
    }
    
    ## verify otp
    POST http://localhost:5000/api/auth/verify-otp
    Content-Type: application/json
    Body:
    {
        "email": "dhinakaran1845@gmail.com",
        "otp": "797690"
    }

    ## harini
    {
        POST http://localhost:5000/api/auth/register
        Content-Type: application/json
        Body:
        {
            "name": "Harini",
            "email": "harinimadhan2005@gmail.com",
            "password": "harinim123"
        }

        ## Test Protected Profile Route:
        GET http://localhost:5000/api/auth/profile
        Headers:
        Authorization: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2ODdjOGIxMTUxYWUwMjYwOGJjNGRkMTkiLCJpYXQiOjE3NTI5OTQ4OTIsImV4cCI6MTc1MzU5OTY5Mn0.kVgrQ4E8cqZ7_6LXCgtfDa1pzt3mkyPSDQoIY7gWPoM
    }
}

## admin
{
    ## signup / register
    POST http://localhost:5000/api/auth/make-admin
    Content-Type: application/json
    Body:
    {
        "name": "Admin",
        "email": "admin@example.com",
        "password": "admin123"
    }

    ## user to admin
    PUT http://localhost:5000/api/auth/make-admin/687ba9f7a6840e1ea4e5c424
    Headers:
    Authorization: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2ODdiYTlmN2E2ODQwZTFlYTRlNWM0MjQiLCJpYXQiOjE3NTI5MzU3ODMsImV4cCI6MTc1MzU0MDU4M30.KYgrT3BG3zRKQBK1ugmBhfWGHpb8YfpzEER38lwCQOc

    ## signin / login
    POST http://localhost:5000/api/auth/login
    Content-Type: application/json
    Body:
    {
        "email": "admin@example.com",
        "password": "admin123"
    }

    ## Test Protected Profile Route:
    GET http://localhost:5000/api/auth/profile
    Headers:
    Authorization: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2ODdiYTlmN2E2ODQwZTFlYTRlNWM0MjQiLCJpYXQiOjE3NTI5MzU3ODMsImV4cCI6MTc1MzU0MDU4M30.KYgrT3BG3zRKQBK1ugmBhfWGHpb8YfpzEER38lwCQOc
}

## product (admin)
{
    ## upload product
    POST http://localhost:5000/api/products
    Content-Type: application/json
    Body:
    {
        {
        "name": "Modern Wooden Bedroom Set",
        "description": "A beautifully designed modern wooden bedroom interior package including bed, wardrobe, and study table.",
        "price": 18999,
        "originalPrice": 22999,
        "category": "bedroom",
        "images": [
            {
            "url": "https://yourcdn.com/images/wooden-bedroom.jpg",
            "alt": "Modern wooden bedroom set"
            }
        ],
        "specifications": {
            "material": "Solid Teak Wood",
            "color": "Walnut Brown",
            "style": "Modern",
            "warranty": "5 years"
        },
        "roomSizeRequirements": {
            "minLength": 10,
            "maxLength": 20,
            "minWidth": 10,
            "maxWidth": 20,
            "minHeight": 9,
            "maxHeight": 12
        },
        "stock": 10,
        "deliveryPincodes": [],
        "tags": ["wooden", "bedroom", "modern", "compact"],
        "featured": true,
        "rating": 4.5,
        "numReviews": 12,
        "isAvailable": true,
        "status": "active"
        }
    }

    ## update product
    PUT http://localhost:5000/api/admin/products/687bc1b0938c36c87a1a5f37
    Content-Type: application/json
    Body:
    {
        "name": "Modern Wooden Bedroom Set",
        "price": 17499
    }
    Headers:
    Authorization: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2ODdiYTlmN2E2ODQwZTFlYTRlNWM0MjQiLCJpYXQiOjE3NTI5MzU3ODMsImV4cCI6MTc1MzU0MDU4M30.KYgrT3BG3zRKQBK1ugmBhfWGHpb8YfpzEER38lwCQOc
    
    ## delete product
    DELETE http://localhost:5000/api/admin/products/687bc1b0938c36c87a1a5f37
    Headers:
    Authorization: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2ODdiYTlmN2E2ODQwZTFlYTRlNWM0MjQiLCJpYXQiOjE3NTI5MzU3ODMsImV4cCI6MTc1MzU0MDU4M30.KYgrT3BG3zRKQBK1ugmBhfWGHpb8YfpzEER38lwCQOc

    ## get all products 
    GET http://localhost:5000/api/admin/products
    Headers:
    Authorization: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2ODdiYTlmN2E2ODQwZTFlYTRlNWM0MjQiLCJpYXQiOjE3NTI5MzU3ODMsImV4cCI6MTc1MzU0MDU4M30.KYgrT3BG3zRKQBK1ugmBhfWGHpb8YfpzEER38lwCQOc
}

## order 
{
    ## user
    {
        ## post order
        POST http://localhost:5000/api/orders
        Headers:
        Authorization: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2ODdiZGQyY2QzMDg3Y2I5YWRiNWRiYzQiLCJpYXQiOjE3NTMzNDIzODEsImV4cCI6MTc1Mzk0NzE4MX0.6Li-w3nEBwsGPQaGwYWU8de9lB7qoxqKxSl0coo9cAM

        Content-Type: application/json
        Body:
        {
        "shippingAddress": {
            "name": "Dhinakaran",
            "street": "123 Main Street",
            "city": "Chennai",
            "state": "Tamil Nadu",
            "pincode": "600001",
            "country": "India",
            "phone": "9876543210"
        },
        "items": [
            {
            "product": "687ba058493b023e106626b0",  // 🔁 Use your actual Product ID
            "quantity": 1,
            "price": 17499,
            "roomSize": {
                "length": 12,
                "width": 12,
                "height": 10
            }
            }
        ],
        "subtotal": 17499,
        "tax": 3149.82,
        "shippingCost": 0,
        "discount": 0,
        "total": 20648.82,
        "paymentMethod": "stripe",  // or "cod"
        "paymentStatus": "unpaid",  // Default before payment
        "status": "pending"
        }

        ## get orders 
        GET http://localhost:5000/api/orders/my-orders
        Headers:
        Authorization: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2ODdiZGQyY2QzMDg3Y2I5YWRiNWRiYzQiLCJpYXQiOjE3NTMzNDIzODEsImV4cCI6MTc1Mzk0NzE4MX0.6Li-w3nEBwsGPQaGwYWU8de9lB7qoxqKxSl0coo9cAM

        ## get orders by id
        GET http://localhost:5000/api/orders/687c87401109419df5ffd9af
        Headers:
        Authorization: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2ODdiZGQyY2QzMDg3Y2I5YWRiNWRiYzQiLCJpYXQiOjE3NTMzNDIzODEsImV4cCI6MTc1Mzk0NzE4MX0.6Li-w3nEBwsGPQaGwYWU8de9lB7qoxqKxSl0coo9cAM
    }

    ## admin
    {
        ## Get all orders
        GET http://localhost:5000/api/admin/orders
        Headers:
        Authorization: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2ODdiYTlmN2E2ODQwZTFlYTRlNWM0MjQiLCJpYXQiOjE3NTI5MzU3ODMsImV4cCI6MTc1MzU0MDU4M30.KYgrT3BG3zRKQBK1ugmBhfWGHpb8YfpzEER38lwCQOc
    
        ## Update Order Status
        PUT http://localhost:5000/api/admin/orders/687c87401109419df5ffd9af
        Headers:
        Authorization: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2ODdiYTlmN2E2ODQwZTFlYTRlNWM0MjQiLCJpYXQiOjE3NTI5MzU3ODMsImV4cCI6MTc1MzU0MDU4M30.KYgrT3BG3zRKQBK1ugmBhfWGHpb8YfpzEER38lwCQOc
    
        Content-Type: application/json
        Body:
        {
            "status": "shipped"
        }

        ## Get status 
        GET http://localhost:5000/api/orders/admin/status/shipped
        GET http://localhost:5000/api/orders/admin/status/confirmed
        GET http://localhost:5000/api/orders/admin/status/cancelled
        Headers:
        Authorization: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2ODdiYTlmN2E2ODQwZTFlYTRlNWM0MjQiLCJpYXQiOjE3NTI5MzU3ODMsImV4cCI6MTc1MzU0MDU4M30.KYgrT3BG3zRKQBK1ugmBhfWGHpb8YfpzEER38lwCQOc
    }
}

## payment
{
    ## Create payment intent 
    Headers:
    Authorization: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2ODdiZGQyY2QzMDg3Y2I5YWRiNWRiYzQiLCJpYXQiOjE3NTMzNDIzODEsImV4cCI6MTc1Mzk0NzE4MX0.6Li-w3nEBwsGPQaGwYWU8de9lB7qoxqKxSl0coo9cAM
    Content-Type: application/json
    Body:
    { 
        "amount": 20648.82 
    }

    ## Update payment status
    Headers:
    Authorization: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2ODdiZGQyY2QzMDg3Y2I5YWRiNWRiYzQiLCJpYXQiOjE3NTMzNDIzODEsImV4cCI6MTc1Mzk0NzE4MX0.6Li-w3nEBwsGPQaGwYWU8de9lB7qoxqKxSl0coo9cAM

    Content-Type: application/json
    Body:
    {
        "paymentStatus": "paid",
        "paymentDetails": {
            "paymentId": "pi_123456789",
            "method": "stripe"
        }
    }
}

## category
{
    ## add cart
    POST http://localhost:5000/api/cart/add
    Headers:
    Authorization: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2ODdiZGQyY2QzMDg3Y2I5YWRiNWRiYzQiLCJpYXQiOjE3NTMzNDIzODEsImV4cCI6MTc1Mzk0NzE4MX0.6Li-w3nEBwsGPQaGwYWU8de9lB7qoxqKxSl0coo9cAM

    Content-Type: application/json
    Body:
    {
        "productId": "687bec0b6fdbd6f1e9363dd0",
        "quantity": 2,
        "roomSize": {
            "length": 12,
            "width": 12,
            "height": 10
        }
    }

    ## view cart
    GET http://localhost:5000/api/cart
    Headers:
    Authorization: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2ODdiZGQyY2QzMDg3Y2I5YWRiNWRiYzQiLCJpYXQiOjE3NTMzNDIzODEsImV4cCI6MTc1Mzk0NzE4MX0.6Li-w3nEBwsGPQaGwYWU8de9lB7qoxqKxSl0coo9cAM

    ## Update cart
    PUT http://localhost:5000/api/cart/update
    Headers:
    Authorization: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2ODdiZGQyY2QzMDg3Y2I5YWRiNWRiYzQiLCJpYXQiOjE3NTMzNDIzODEsImV4cCI6MTc1Mzk0NzE4MX0.6Li-w3nEBwsGPQaGwYWU8de9lB7qoxqKxSl0coo9cAM

    Content-Type: application/json
    Body:
    {
        "productId": "687bec0b6fdbd6f1e9363dd0",
        "quantity": 3,
        "roomSize": {
            "length": 14,
            "width": 14,
            "height": 10
        }
    }

    ## Delete cart
    DELETE http://localhost:5000/api/cart/remove/687bec0b6fdbd6f1e9363dd0
    Headers:
    Authorization: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2ODdiZGQyY2QzMDg3Y2I5YWRiNWRiYzQiLCJpYXQiOjE3NTMzNDIzODEsImV4cCI6MTc1Mzk0NzE4MX0.6Li-w3nEBwsGPQaGwYWU8de9lB7qoxqKxSl0coo9cAM
}

## Reviews
{
    ## post Reviews
    POST http://localhost:5000/api/reviews
    Headers:
    Authorization: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2ODdiZGQyY2QzMDg3Y2I5YWRiNWRiYzQiLCJpYXQiOjE3NTMzNDIzODEsImV4cCI6MTc1Mzk0NzE4MX0.6Li-w3nEBwsGPQaGwYWU8de9lB7qoxqKxSl0coo9cAM

    Content-Type: application/json
    Body:
    {
        "productId": "687ba058493b023e106626b0",
        "rating": 4,
        "title": "Stylish and Durable",
        "comment": "Fits perfectly in my living room. Great build quality!"
    }

    ## View reviews
    GET http://localhost:5000/api/reviews/product/687bec0b6fdbd6f1e9363dd0
}

## refund
{
    ## refund by order id
    POST http://localhost:5000/api/refund
    Headers:
    Authorization: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2ODdiZGQyY2QzMDg3Y2I5YWRiNWRiYzQiLCJpYXQiOjE3NTMzNDIzODEsImV4cCI6MTc1Mzk0NzE4MX0.6Li-w3nEBwsGPQaGwYWU8de9lB7qoxqKxSl0coo9cAM
    Content-Type: application/json
    Body:
    {
        "paymentIntentId": "pi_3RmqQqI1VdVbVxxV1sU6F2ic"
    }
}


<script src="https://www.gstatic.com/dialogflow-console/fast/messenger/bootstrap.js?v=1"></script>
<df-messenger
  intent="WELCOME"
  chat-title="RoomAuraAssistant"
  agent-id="544d4826-c460-4222-be11-b44a76a62bdb"
  language-code="en"
></df-messenger>