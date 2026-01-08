# 🇮🇳 Singh Shop: Next-Gen AI Microservices E-Commerce

**Singh Shop** is a premium, AI-powered e-commerce platform demonstrating the evolution from a monolithic architecture to a scalable, event-driven microservices ecosystem using Kafka.

![Singh Shop Logo](./1-without-microservices/frontend/public/logo.png)

## 🚀 Project Overview

This repository showcases a complete architectural journey in three stages:

1.  **Stage 1: The Monolith** (`1-without-microservices`)
    *   A traditional Node.js/Express backend paired with a Next.js 16 frontend.
    *   **Use Case**: rapid prototyping, MVP development.
    *   **Limitation**: Tightly coupled services, hard to scale individual components.

2.  **Stage 2: Microservices with Single Kafka** (`2-microservices-single-kafka-server`)
    *   Decomposition into distinct services (Auth, Order, Payment, Product) communicating via a single Kafka broker.
    *   **Improvement**: Decoupled architecture, asynchronous processing.

3.  **Stage 3: Scalable Cluster** (`3-microservices-kafka-cluster`)
    *   Production-ready setup with a Kafka Cluster for high availability and fault tolerance.
    *   **Goal**: "FAANG-level" scalability and reliability.

---

## ✨ Key Features & Enhancements

We didn't just build a backend; we created a premium user experience "Singh Shop":

*   **🎨 Premium UI/UX**: Rebranded with a "Luxury Gold/Black" theme, modern typography, and responsive design using Tailwind CSS.
*   **🤖 AI-Powered Recommendations**: Integrated a dedicated `product-service` that uses intelligent logic to suggest complementary products (e.g., suggesting a "Leather Wallet" when you buy a "Smart Watch").
*   **⚡ Modern Tech Stack**:
    *   **Frontend**: Next.js 16 (App Router), React 19, Lucide Icons.
    *   **Backend**: Node.js, Express, KafkaJS.
    *   **Infrastructure**: Docker, Docker Compose, Apache Kafka.

---

## 🛠️ Implementation Details

### The "Product Service"
To support our AI features, we introduced a new microservice specifically for product management:
*   **Role**: Serves the product catalog and handles the `POST /recommend` logic.
*   **Integration**: Decoupled from the main order flow, allowing us to scale recommendation logic independently (e.g., upgrading to a Python/PyTorch model later without touching the core order system).

### Next.js App Router & Server Components
We utilized the latest Next.js 16 features, ensuring fast initial loads and SEO-friendly rendering while keeping interaction logical in client components.

---

## 🐛 Challenges Faced & Solved

Developing high-end applications comes with complex hurdles. Here is how we solved them:

### 1. The "Metadata in Client Component" Error
*   **Problem**: Next.js 16 forbids exporting `metadata` (for SEO) from a component marked with `"use client"`. Our `layout.jsx` needed `QueryClientProvider` (a client feature) but also needed to define the page title.
*   **Solution**: We refactored the architecture by extracting the client-side logic into a dedicated **`Providers.jsx`** component.
    *   `layout.jsx` -> Remained a **Server Component** (kept `metadata`).
    *   `Providers.jsx` -> Marked `"use client"` and wrapped the app's children.

### 2. Hydration Mismatches
*   **Problem**: We encountered "Hydration failed" errors because browser extensions (like color pickers) were injecting extra attributes into the HTML `<body>` before React loaded, causing a mismatch with the server-rendered HTML.
*   **Solution**: We applied `suppressHydrationWarning={true}` to the `<body>` tag, a best practice for dealing with uncontrollable browser extension interference.

### 3. Microservices Data Consistency
*   **Problem**: Ensuring all services (Auth, Order, Analytics) stay in sync without a shared database.
*   **Solution**: Implemented **Event-Driven Architecture** using Kafka. When an order is placed, an `ORDER_CREATED` event is emitted. The Email and Analytics services independently subscribe to this event to perform their tasks (sending simple emails, updating dashboards) without direct API coupling.

---

## 🏃‍♂️ How to Run

### Prerequisites
*   Docker & Docker Compose
*   Node.js 18+

### Setup
1.  **Clone the Repo**:
    ```bash
    git clone https://github.com/bhawansh1/my-shop-microservices.git
    cd my-shop-microservices
    ```

2.  **Choose Your Stage**:
    *   **Monolith**: `cd 1-without-microservices`
    *   **Microservices**: `cd 2-microservices-single-kafka-server`

3.  **Launch**:
    *(For microservices)*
    ```bash
    cd services/kafka
    docker-compose up -d
    # Then start individual services in separate terminals
    ```

See [HOW_TO_RUN.md](./HOW_TO_RUN.md) for detailed start-up scripts for every service.

---

**Built with ❤️ for the Singh Shop Architecture**
