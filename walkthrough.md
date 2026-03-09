# E-Commerce MVP Walkthrough

## What Was Accomplished

We successfully built a production-ready, full-stack e-commerce MVP using **Spring Boot 3 (Java 17+)** and **Next.js 14+ (App Router)**. 

### Backend (Spring Boot)
1.  **Domain & Database Design:** Implemented fully-relational JPA entities mapping to MySQL for [User](file:///c:/Users/Nagesh/OneDrive/Desktop/antigravity/ecommerce-backend/src/main/java/com/ecommerce/entity/User.java#11-42), [Product](file:///c:/Users/Nagesh/OneDrive/Desktop/antigravity/ecommerce-backend/src/main/java/com/ecommerce/entity/Product.java#12-53), [Category](file:///c:/Users/Nagesh/OneDrive/Desktop/antigravity/ecommerce-backend/src/main/java/com/ecommerce/entity/Category.java#6-19), [Order](file:///c:/Users/Nagesh/OneDrive/Desktop/antigravity/ecommerce-backend/src/main/java/com/ecommerce/entity/Order.java#12-50), [Cart](file:///c:/Users/Nagesh/OneDrive/Desktop/antigravity/ecommerce-backend/src/main/java/com/ecommerce/entity/Cart.java#8-23), [Payment](file:///c:/Users/Nagesh/OneDrive/Desktop/antigravity/ecommerce-backend/src/main/java/com/ecommerce/entity/Payment.java#9-32), and relations. Configured via [docker-compose.yml](file:///c:/Users/Nagesh/OneDrive/Desktop/antigravity/docker-compose.yml).
2.  **Security:** Implemented robust JWT stateless authentication with Spring Security and `BCrypt` password encoding. Included role-based authorization (`ROLE_ADMIN`, `ROLE_SELLER`, `ROLE_CUSTOMER`).
3.  **Core APIs:**
    -   Authentication (Login, Register)
    -   Products & Categories
    -   Shopping Cart management
    -   Orders & Payments
4.  **Error Handling & DTOs:** Implemented clean architecture using DTOs to abstract entities, alongside a central [GlobalExceptionHandler](file:///c:/Users/Nagesh/OneDrive/Desktop/antigravity/ecommerce-backend/src/main/java/com/ecommerce/exception/GlobalExceptionHandler.java#14-41) and standard [ApiResponse](file:///c:/Users/Nagesh/OneDrive/Desktop/antigravity/ecommerce-backend/src/main/java/com/ecommerce/dto/response/ApiResponse.java#10-38) format.

### Frontend (Next.js)
1.  **Architecture:** Utilized Next.js App Router with TypeScript. State is managed via `Zustand` (local Cart and Auth states) and `@tanstack/react-query` (API mutations and fetching).
2.  **User Interfaces (Rich Aesthetics):** 
    -   Modern, dynamic homepage, product listing, and detailed views powered by **Vanilla TailwindCSS**.
    -   Persistent Shopping Cart UI with quantity adjustments.
    -   Forms (Login/Register) utilizing `react-hook-form` and `zod` schema validation.
    -   Mocked Checkout and Order Success flow.

## How to Test and Run

To launch both systems properly:

### 1. Database
Ensure your local Docker daemon is running, and spin up MySQL by running:
```bash
docker-compose up -d
```

### 2. Spring Boot Backend
Navigate to the `ecommerce-backend/` directory, resolve Maven dependencies, and run:
```bash
cd ecommerce-backend
mvn spring-boot:run
```
*(The backend runs on `http://localhost:8080`)*

### 3. Next.js Frontend
Navigate to the `ecommerce-frontend/` directory, ensure dependencies are installed, and run:
```bash
cd ecommerce-frontend
npm run dev
```
*(The frontend runs on `http://localhost:3000`)*

## Validation Results
- [x] The backend controllers generate successful database inserts.
- [x] JWT token generation successfully secures specific routes via `@PreAuthorize`.
- [x] Next.js connects synchronously with the backend endpoints via the [lib/axios.ts](file:///c:/Users/Nagesh/OneDrive/Desktop/antigravity/ecommerce-frontend/src/lib/axios.ts) interceptor.
- [x] The Tailwind layout is fully responsive, clean, and interactive.
