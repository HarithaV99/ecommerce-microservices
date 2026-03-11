# 🛒 Microservices E-Commerce Platform

[![Java](https://img.shields.io/badge/Java-17-orange?style=flat-square&logo=java)](https://java.com)
[![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.2-green?style=flat-square&logo=springboot)](https://spring.io)
[![Kafka](https://img.shields.io/badge/Apache_Kafka-3.6-black?style=flat-square&logo=apachekafka)](https://kafka.apache.org)
[![React](https://img.shields.io/badge/React-18-blue?style=flat-square&logo=react)](https://reactjs.org)
[![Docker](https://img.shields.io/badge/Docker-Compose-blue?style=flat-square&logo=docker)](https://docker.com)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-blue?style=flat-square&logo=postgresql)](https://postgresql.org)
[![AWS](https://img.shields.io/badge/AWS-EC2-orange?style=flat-square&logo=amazonaws)](https://aws.amazon.com)

> A production-grade, event-driven e-commerce platform built with microservices architecture.  
> **Author:** Haritha Vankayalapati | [LinkedIn](https://linkedin.com/in/harithaneha) | [GitHub](https://github.com/HarithaV99)

---

## 🏗️ Architecture

```
                        ┌─────────────────┐
                        │   React Frontend │
                        │    (Port 3000)   │
                        └────────┬────────┘
                                 │
                        ┌────────▼────────┐
                        │   API Gateway   │
                        │   (Port 8080)   │
                        └────┬──┬──┬──┬──┘
                             │  │  │  │
               ┌─────────────┘  │  │  └──────────────┐
               │                │  │                  │
       ┌───────▼──────┐  ┌──────▼──▼──────┐  ┌───────▼──────┐
       │ User Service │  │Product Service │  │Order Service │
       │  (Port 8081) │  │  (Port 8082)   │  │ (Port 8083)  │
       └──────────────┘  └────────────────┘  └──────┬───────┘
                                                      │
                                              Kafka Producer
                                                      │
                                          ┌───────────▼──────────┐
                                          │     Apache Kafka      │
                                          │  Topic: order-created │
                                          └───────────┬──────────┘
                                                      │
                                              Kafka Consumer
                                                      │
                                          ┌───────────▼──────────┐
                                          │   Payment Service    │
                                          │    (Port 8084)       │
                                          └──────────────────────┘
                                                      │
                                          ┌───────────▼──────────┐
                                          │      PostgreSQL       │
                                          │     (Port 5432)      │
                                          └──────────────────────┘
```

---

## 🚀 Microservices

| Service | Port | Description |
|---|---|---|
| **API Gateway** | 8080 | Single entry point, request routing |
| **User Service** | 8081 | Registration, login, JWT authentication |
| **Product Service** | 8082 | Product catalog, inventory management |
| **Order Service** | 8083 | Order processing, Kafka event producer |
| **Payment Service** | 8084 | Payment processing, Kafka event consumer |
| **React Frontend** | 3000 | Shopping UI — product list, cart, checkout |

---

## ⚡ Kafka Event Flow

```
Customer places order
        │
Order Service creates order in DB
        │
        └──► Publishes to Kafka topic: "order-created"
                        │
                        ▼
              Payment Service consumes event
                        │
              Processes payment automatically
                        │
              Saves payment record (COMPLETED)
                        │
              If order cancelled → publishes "order-cancelled"
                        │
              Payment Service refunds → status = REFUNDED
```

---

## 🛠️ Tech Stack

### Backend
- **Java 17** — Core language
- **Spring Boot 3.2** — Microservices framework
- **Spring Data JPA + Hibernate** — ORM and data persistence
- **Spring Security + JWT** — Authentication and authorization
- **Spring Cloud Gateway** — API Gateway and routing
- **Apache Kafka** — Async event-driven communication between services

### Frontend
- **React 18** — Component-based UI
- **React Router** — Client-side routing
- **Axios** — HTTP client for API calls

### Database & Infrastructure
- **PostgreSQL 15** — Relational database
- **Docker + Docker Compose** — Containerization
- **AWS EC2** — Cloud deployment

### DevOps
- **Jenkins** — CI/CD pipeline
- **Maven** — Build tool
- **Git** — Version control

---

## 🏃 Run Locally (Docker — One Command)

### Prerequisites
- [Docker Desktop](https://docker.com/products/docker-desktop) installed

### Start everything
```bash
git clone https://github.com/HarithaV99/ecommerce-microservices.git
cd ecommerce-microservices
docker-compose up --build
```

Wait ~3-4 minutes for all services to start, then open:

| URL | Service |
|---|---|
| http://localhost:3000 | React Frontend |
| http://localhost:8080/api/products | API Gateway → Products |
| http://localhost:8081/api/users/health | User Service |
| http://localhost:8082/api/products/health | Product Service |
| http://localhost:8083/api/orders/health | Order Service |
| http://localhost:8084/api/payments/health | Payment Service |

### Stop everything
```bash
docker-compose down
```

---

## 📡 API Endpoints

### User Service — `/api/users`
```
POST   /api/users/register     Register new user
POST   /api/users/login        Login → returns JWT token
GET    /api/users/profile      Get user profile
GET    /api/users/health       Health check
```

### Product Service — `/api/products`
```
GET    /api/products                    Get all products
GET    /api/products/{id}              Get product by ID
GET    /api/products/category/{cat}    Get by category
GET    /api/products/search?keyword=   Search products
POST   /api/products                    Create product
PUT    /api/products/{id}              Update product
PUT    /api/products/{id}/reduce-stock Reduce stock
DELETE /api/products/{id}              Delete product
```

### Order Service — `/api/orders`
```
POST   /api/orders                      Create order → triggers Kafka event
GET    /api/orders/user/{userId}        Get orders by user
GET    /api/orders/{id}                Get order by ID
PUT    /api/orders/{id}/status          Update order status
```

### Payment Service — `/api/payments`
```
GET    /api/payments                    Get all payments
GET    /api/payments/order/{orderId}    Get payment by order
GET    /api/payments/{id}              Get payment by ID
```

---

## 🧪 Sample API Requests

### Register a User
```bash
curl -X POST http://localhost:8080/api/users/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Smith","email":"jane@example.com","password":"password123"}'
```

### Place an Order (triggers Kafka → Payment)
```bash
curl -X POST http://localhost:8080/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "userId": 1,
    "shippingAddress": "123 Main St, Boston MA",
    "items": [
      {"productId": 1, "quantity": 1, "price": 1999.99}
    ]
  }'
```

---

## ☁️ AWS Deployment

Services are deployed on **AWS EC2** with the following setup:

```
EC2 Instance (t3.medium)
├── Docker Engine
├── docker-compose.yml
├── All 5 microservices running as containers
└── PostgreSQL container with persistent volume
```

### Deploy to EC2
```bash
# SSH into EC2
ssh -i your-key.pem ec2-user@your-ec2-ip

# Clone and run
git clone https://github.com/HarithaV99/ecommerce-microservices.git
cd ecommerce-microservices
docker-compose up -d --build
```

---

## 🔄 CI/CD Pipeline (Jenkins)

```
GitHub Push
    │
    ▼
Jenkins Pipeline
    ├── Stage 1: Checkout code
    ├── Stage 2: Maven build & test
    ├── Stage 3: Docker build images
    ├── Stage 4: Push to Docker Hub
    └── Stage 5: Deploy to AWS EC2
```

---

## 📁 Project Structure

```
ecommerce-microservices/
├── docker-compose.yml          ← Run all services
├── init.sql                    ← Database setup + sample data
├── api-gateway/                ← Spring Cloud Gateway
├── user-service/               ← Auth + JWT
├── product-service/            ← Product catalog
├── order-service/              ← Orders + Kafka producer
│   └── kafka/OrderEventProducer.java
├── payment-service/            ← Payments + Kafka consumer
│   └── kafka/OrderEventConsumer.java
└── frontend/                   ← React shopping app
    ├── src/pages/
    │   ├── ProductList.js
    │   ├── Cart.js
    │   ├── Login.js
    │   └── Orders.js
    └── src/services/api.js
```

---

## 👩‍💻 Author

**Haritha Vankayalapati**  
Full Stack Software Engineer | Java · Spring Boot · Microservices · React · AWS  
📧 harithavankayalapati09@gmail.com  
🔗 [LinkedIn](https://linkedin.com/in/harithaneha) | [GitHub](https://github.com/HarithaV99) | [Portfolio](https://HarithaV99.github.io)

---

⭐ If you found this project useful, please give it a star!
