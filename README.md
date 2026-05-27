# 🛒 E-commerce Order Management System

![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white)
![Docker](https://img.shields.io/badge/docker-%230db7ed.svg?style=for-the-badge&logo=docker&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-black?style=for-the-badge&logo=JSON%20web%20tokens)

A robust and scalable backend system for managing e-commerce operations, designed with clear modularity and secure access controls. This project handles the end-to-end lifecycle of users, products, and complex multi-item orders.

## ✨ Features

- **Modular Architecture:** Cleanly separated domains for `User`, `Admin`, `Product`, `Order`, and `OrderItem`.
- **Role-Based Authentication (JWT):** - Secure endpoints using JSON Web Tokens.
  - **Admin-only privileges** for creating, updating, and managing product inventory.
  - Users can securely browse products and place orders.
- **Advanced Database Transactions:** - Utilizes **Prisma Nested Writes** and loop-based logic to handle complex transactions.
  - Seamlessly process single orders containing multiple order items in a single, secure database transaction.
- **Data Validation:** Implementation of **DTOs** (Data Transfer Objects) to ensure incoming data is strictly typed and validated.
- **Containerized Database:** Fully containerized PostgreSQL database setup using **Docker** for consistent development environments.

## 🛠️ Tech Stack

- **ORM:** Prisma
- **Database:** PostgreSQL
- **Infrastructure:** Docker
- **Security:** JWT (JSON Web Tokens)
- **Architecture:** DTO-based Data Validation & Relational Modeling

## 🗄️ Database Relationships

The database is highly relational to ensure data integrity:

- **User / Admin:** Distinct roles mapping to different access permissions.
- **Order to User:** `1:N` (A user can have multiple orders).
- **Order to OrderItem:** `1:N` (An order contains multiple specific items).
- **OrderItem to Product:** `N:1` (An order item references a specific product in the catalog).

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed on your machine:

- Node.js
- Docker & Docker Compose
- Prisma CLI (`npm i -g prisma`)

### Installation

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/yourusername/ecommerce-order-management.git](https://github.com/yourusername/ecommerce-order-management.git)
   cd ecommerce-order-management
   ```

# 2 Bash

```bash
npm install
```

## 3. Set up Environment Variables:

Create a `.env` file in the root directory and add the following:

```plaintext
DATABASE_URL="postgresql://user:password@localhost:5432/ecommerce?schema=public"
JWT_SECRET="your_super_secret_jwt_key"
```

## 4. Start the PostgreSQL database via Docker:

```bash
docker-compose up -d
```

## 5. Run Prisma Migrations:

```bash
npx prisma migrate dev --name init
def npx prisma generate
```

## 6. Start the application:

```bash
npm run start:dev
```

# 📝 Usage Highlights

**Complex Order Creation (Nested Writes)**
When a user places an order, the system utilizes Prisma's nested writes to ensure that the Order record and all associated OrderItem records are created simultaneously. This guarantees that no partial data is saved if an error occurs mid-transaction.

# 🤝 Contributing

Contributions, issues, and feature requests are welcome!
Feel free to check the issues page.

# 📄 License

This project is MIT licensed.

### Tips for Customization before committing:

1. Replace `https://github.com/yourusername/ecommerce-order-management.git` with your actual GitHub repository URL.
2. If you are using a specific framework (like NestJS, Express, or Spring Boot), you might want to add its badge to the top section! (e.g., `![NestJS](https://img.shields.io/badge/nestjs-%23E0234E.svg?style=for-the-badge&logo=nestjs&logoColor=white)`).
