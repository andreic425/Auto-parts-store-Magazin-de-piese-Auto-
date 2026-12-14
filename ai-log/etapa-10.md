# Stage 10: AI Journal

## Tools
- Gemini

## Conversations
- <https://share.gemini.google/yZTzSSTPnEk0>

## Key Prompts
### 1. How connecting a MariaDB database to a website works
- Asked: What is the concept and mechanism by which a MariaDB database connects to a website?
- Received: An explanation of the 6-step architecture—for security reasons, the browser does not access MariaDB directly; instead, it sends a request to the backend. The backend uses a driver/connector (e.g., `mysql2` for Node.js, or PDO for PHP) along with connection credentials (host, port, database name, user, password). It then executes parameterized SQL queries (prepared statements) to prevent SQL Injection and returns the data—formatted as JSON or HTML—to the frontend, ensuring security, dynamic content, and data persistence.
- Changed or rejected: I implemented this workflow in the auto parts store project using Node.js + Express with the `mysql2` driver (instead of the PHP/PDO example). I also configured the connection variables (host, port `3308`, database name, user, and password) via an `.env` file to connect to the MariaDB container running in Docker.

## What I learned / what didn't work
I gained an understanding of why communication with a MariaDB database must always go through the backend (to protect credentials and prevent SQL Injection via parameterized queries). I also learned the full 6-step workflow between the browser, the backend, and MariaDB, as well as how data persistence and dynamic data display are achieved in a web application.