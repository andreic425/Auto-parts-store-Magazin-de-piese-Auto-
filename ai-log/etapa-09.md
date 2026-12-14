# Stage 9: AI Journal

## Tools
- Gemini

## Conversations
- <https://share.gemini.google/SDjRf1QyQ9vD>

## Key Prompts
### 1. How a backend works (Request, Business Logic, Database, Response)
- Asked: What is a backend, and what are the steps it takes to process an application action, such as placing an order?
- Received: An explanation of the 4-step flow — the Request (sent via API/HTTP), Business Logic (verifying authentication and stock, calculating prices and discounts), Database interaction (querying or saving data), and the Response (returned to the frontend in JSON format).
- Changed or rejected: I applied this flow specifically to an auto parts store scenario (checking parts inventory, calculating prices, and recording customer orders) and discarded the restaurant analogy, as it did not fit the project's domain.

### 2. Main components of a backend
- Asked: What are the essential components that make up a backend architecture?
- Received: An overview of 5 core components — the Server (the instance that listens for requests and executes code), Languages ​​and Frameworks (Node.js, Python, Java, C#, Go, PHP), the API (the communication bridge to the frontend), the Database (relational, such as PostgreSQL/MySQL, or non-relational, such as MongoDB/Redis), and Authentication/Security (hashed passwords, JWT, OAuth, permissions). - Changes or rejections: I defined the structure of the components to plan the backend architecture for the auto parts store (storing parts and orders in a relational database and securing user accounts).

## What I learned / what didn't work
I gained an understanding of how the frontend communicates with the backend via an API through a 4-step process (Request, Business Logic, Database, Response), as well as the components required (server, framework, API, database, security) to support the functionality of an online auto parts store.