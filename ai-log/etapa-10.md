# Stage 10: AI Journal

## Tools
- Gemini

## Conversations
- <https://share.gemini.google/yZTzSSTPnEk0>

## Key Prompts
### 1. Cum funcționează conectarea unei baze de date MariaDB cu un site web
- Asked: care este ideea și mecanismul prin care o bază de date MariaDB se conectează la un site web.
- Received: explicația arhitecturii în 6 pași — browserul nu accesează direct MariaDB din motive de securitate, ci trimite cererea către backend, care folosește un driver/conector (ex. `mysql2` în Node.js, PDO în PHP) cu datele de conectare (host, port, nume bază de date, utilizator, parolă), execută interogări SQL parametrizate (prepared statements) împotriva SQL Injection și returnează datele sub formă de JSON/HTML către frontend, asigurând securitate, conținut dinamic și persistență.
- Changed or rejected: am aplicat acest flux în proiectul magazinului de piese auto folosind Node.js + Express cu driverul `mysql2` (în locul exemplului în PHP cu PDO) și am configurat variabilele de conectare (host, port `3308`, baza de date, utilizator și parolă) prin `.env` către containerul MariaDB din Docker.

## What I learned / what didn't work
Am înțeles de ce comunicarea cu baza de date MariaDB trece obligatoriu prin backend (pentru a proteja credențialele și a preveni SQL Injection prin interogări parametrizate), cum funcționează fluxul complet dintre browser, backend și MariaDB în 6 pași și cum se asigură persistența și afișarea dinamică a datelor într-o aplicație web.