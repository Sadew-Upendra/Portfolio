import { ArticleItem } from "@/types";

export const backendEngineering: ArticleItem = {
  slug: "backend-engineering-servers-apis-databases-architecture",
  title: "Backend Engineering: Servers, APIs, Databases and Software Architecture",
  subtitle:
    "Understanding what happens behind the scenes of an application: how servers process requests, how APIs connect systems, how databases manage information, and how backend architecture brings everything together.",
  excerpt:
    "Learn backend engineering from the ground up: servers, HTTP, REST APIs, GraphQL, gRPC, databases, authentication, backend architecture, scalability, security, and observability.",
  category: "Backend & Architecture",
  tags: [
    "Backend Engineering",
    "Servers",
    "APIs",
    "Databases",
    "Software Architecture",
    "Microservices",
    "Security",
  ],
  date: "2026-12",
  readingTime: "22 min read",
  coverImage: "/images/articles/backend-engineering-cover.jpg",
  featured: true,
  blocks: [
    {
      type: "callout",
      title: "The Central Idea",
      text: "Every time you log in, search for a product, send a message, or make an online payment, a series of processes takes place behind the interface. Backend engineering is about designing and building the systems that make those experiences possible.",
    },

    { type: "heading", level: 2, text: "1. Introduction: What Happens Behind the Screen?" },
    {
      type: "paragraph",
      text: "Imagine opening an online shopping application. You browse products, select an item, add it to your cart, enter your delivery details, and complete a payment. From your perspective, this is a straightforward sequence of interactions with a user interface. But the moment you press the Add to Cart button, a coordinated pipeline executes behind the scenes within a fraction of a second:",
    },
    {
      type: "list",
      items: [
        "Your application sends an HTTP request to a backend server.",
        "The server receives, routes, and authenticates the request.",
        "The system verifies your identity, permissions, and product availability.",
        "It updates the shopping cart record inside a database.",
        "It returns a structured response back to the frontend to update the UI.",
      ],
    },
    {
      type: "paragraph",
      text: "Backend engineering is not simply about writing server-side code. It involves designing reliable systems, managing data, defining communication contracts, enforcing security, handling failures gracefully, and ensuring applications operate reliably under real-world workloads.",
    },

    { type: "heading", level: 2, text: "2. What Is Backend Engineering?" },
    {
      type: "paragraph",
      text: "Backend engineering is the discipline of designing, developing, testing, deploying, and maintaining the server-side components of software applications. A typical application is structured across three foundational tiers—often supported in production by caches, message brokers, search engines, and background workers:",
    },
    {
      type: "table",
      headers: ["Layer", "Primary Responsibilities", "Common Technologies"],
      rows: [
        [
          "Frontend",
          "User interfaces, forms, navigation, client state, and API communication",
          "HTML, CSS, JavaScript, TypeScript, React, Angular, Vue",
        ],
        [
          "Backend",
          "Business logic, request routing, authentication, authorization, validation, and integrations",
          "Java (Spring Boot), Node.js (Express/NestJS), Python (FastAPI/Django), C# (ASP.NET Core), Go",
        ],
        [
          "Database",
          "Persistent storage, relational integrity, indexing, and transactional data management",
          "PostgreSQL, MySQL, SQL Server, MongoDB, Redis",
        ],
      ],
    },

    { type: "heading", level: 2, text: "3. Understanding How a Backend Application Works" },
    {
      type: "paragraph",
      text: "Consider what happens when a user opens their profile page. First, the frontend dispatches an authenticated HTTP request:",
    },
    {
      type: "code",
      language: "http",
      filename: "request.http",
      code: `GET /api/users/123 HTTP/1.1
Host: api.example.com
Authorization: Bearer <access_token>
Accept: application/json`,
    },
    {
      type: "paragraph",
      text: "The backend server routes the request through authentication middleware, verifies authorization permissions, and queries the database:",
    },
    {
      type: "code",
      language: "sql",
      filename: "query.sql",
      code: `SELECT id, name, email
FROM users
WHERE id = 123;`,
    },
    {
      type: "paragraph",
      text: "Finally, the backend serializes the result into JSON and sends it back to the client:",
    },
    {
      type: "code",
      language: "json",
      filename: "response.json",
      code: `{
  "id": 123,
  "name": "Alex",
  "email": "alex@example.com"
}`,
    },
    {
      type: "code",
      language: "text",
      filename: "request-response-flow.txt",
      code: `User ──▶ Frontend ──(HTTP Request)──▶ Backend Server ──(SQL Query)──▶ Database
                                            │
User ◀── Frontend ◀─(JSON Response)─────────┘`,
    },

    { type: "heading", level: 2, text: "4. Servers: Where Backend Applications Run" },
    {
      type: "paragraph",
      text: "A server is a system that provides resources or services to clients over a network—whether as physical hardware, a virtual machine, a container, or an application process. In client-server architecture, clients never connect directly to private databases; the backend mediates every operation to enforce security and business rules.",
    },
    { type: "heading", level: 3, text: "Web Servers vs. Application Servers" },
    {
      type: "paragraph",
      text: "A web server (such as Nginx, Apache HTTP Server, or IIS) handles HTTP connections, TLS termination, static assets, and reverse proxying, whereas an application server executes dynamic business logic. Frameworks like Spring Boot bundle an embedded Tomcat server, though production deployments frequently place Nginx or a cloud load balancer in front of application instances:",
    },
    {
      type: "code",
      language: "text",
      filename: "server-topology.txt",
      code: `Browser ──▶ Nginx (Reverse Proxy / TLS) ──▶ Spring Boot App ──▶ PostgreSQL`,
    },

    { type: "heading", level: 2, text: "5. HTTP and HTTPS: How the Web Communicates" },
    {
      type: "paragraph",
      text: "HTTP (Hypertext Transfer Protocol) governs client-server communication through structured methods, paths, headers, and optional request bodies:",
    },
    {
      type: "code",
      language: "http",
      filename: "create-user.http",
      code: `POST /api/users HTTP/1.1
Host: api.example.com
Content-Type: application/json

{
  "name": "Alex",
  "email": "alex@example.com"
}`,
    },
    { type: "heading", level: 3, text: "Common HTTP Methods & Status Codes" },
    {
      type: "table",
      headers: ["HTTP Method", "Typical Purpose"],
      rows: [
        ["GET", "Retrieve a resource without side effects"],
        ["POST", "Submit data or create a new resource"],
        ["PUT", "Replace an existing resource representation"],
        ["PATCH", "Partially update specific fields of a resource"],
        ["DELETE", "Remove a resource"],
      ],
    },
    {
      type: "table",
      headers: ["Category", "Meaning", "Common Examples"],
      rows: [
        ["1xx", "Informational", "100 Continue"],
        ["2xx", "Successful", "200 OK, 201 Created, 204 No Content"],
        ["3xx", "Redirection", "301 Moved Permanently, 304 Not Modified"],
        ["4xx", "Client Error", "400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found"],
        ["5xx", "Server Error", "500 Internal Server Error, 502 Bad Gateway, 503 Service Unavailable"],
      ],
    },
    {
      type: "paragraph",
      text: "HTTPS wraps HTTP in TLS (Transport Layer Security), providing encryption in transit, integrity verification, and server authentication via digital certificates.",
    },

    { type: "heading", level: 2, text: "6. APIs: The Communication Bridge Between Software Systems" },
    {
      type: "paragraph",
      text: "An API (Application Programming Interface) defines how software components interact. Modern backends rely primarily on three API communication paradigms: REST (resource-oriented endpoints over HTTP), GraphQL (schema-driven queries where clients request exact fields from a single endpoint), and gRPC (high-performance Remote Procedure Calls using Protocol Buffers over HTTP/2).",
    },
    {
      type: "code",
      language: "graphql",
      filename: "user-query.graphql",
      code: `query {
  user(id: 123) {
    name
    email
    orders {
      id
      total
    }
  }
}`,
    },
    {
      type: "code",
      language: "protobuf",
      filename: "user.proto",
      code: `syntax = "proto3";

service UserService {
  rpc GetUser (GetUserRequest) returns (UserResponse);
}

message GetUserRequest {
  int32 user_id = 1;
}

message UserResponse {
  int32 id = 1;
  string name = 2;
  string email = 3;
}`,
    },
    {
      type: "table",
      headers: ["Feature", "REST", "GraphQL", "gRPC"],
      rows: [
        ["Main Model", "Resource-oriented endpoints", "Query-based against a schema", "Remote procedure calls"],
        ["Payload Format", "JSON", "JSON", "Protocol Buffers (binary)"],
        ["Transport", "HTTP/1.1 or HTTP/2", "HTTP", "HTTP/2"],
        ["Data Selection", "Fixed by endpoint", "Client selects exact fields", "Defined by .proto contract"],
        ["Best Fit", "Public & standard web APIs", "Complex, nested UI data needs", "Low-latency internal microservices"],
      ],
    },

    { type: "heading", level: 2, text: "7. Databases: Where Applications Remember Things" },
    {
      type: "paragraph",
      text: "A Database Management System (DBMS) stores, queries, and protects application state. Relational databases (PostgreSQL, MySQL, SQL Server) organize data into normalized tables linked by primary and foreign keys, whereas NoSQL databases (MongoDB, Redis, Cassandra, Neo4j) support document, key-value, wide-column, and graph models.",
    },
    {
      type: "table",
      headers: ["Aspect", "Relational (SQL)", "Non-Relational (NoSQL)"],
      rows: [
        ["Data Model", "Tables with rows, columns & foreign keys", "Document, key-value, wide-column, or graph"],
        ["Schema", "Predefined & strongly enforced", "Flexible or dynamic per database"],
        ["Transactions", "Full multi-row ACID guarantees", "Varies by engine and scope"],
        ["Typical Workloads", "Financial ledgers, orders, ERP & structured records", "Caching, sessions, real-time feeds, flexible documents"],
      ],
    },
    { type: "heading", level: 3, text: "ACID Transactions & Indexing" },
    {
      type: "paragraph",
      text: "Financial operations—such as transferring LKR 10,000 between two accounts—require Atomicity, Consistency, Isolation, and Durability (ACID) so partial failures never corrupt balances:",
    },
    {
      type: "code",
      language: "sql",
      filename: "transfer.sql",
      code: `BEGIN;

UPDATE accounts SET balance = balance - 10000 WHERE account_id = 'A';
UPDATE accounts SET balance = balance + 10000 WHERE account_id = 'B';

COMMIT;`,
    },
    {
      type: "paragraph",
      text: "To speed up lookups across millions of rows, databases rely on indexes (e.g., CREATE INDEX idx_students_email ON students(email);)—trading extra disk space and write overhead for dramatically faster read queries.",
    },

    { type: "heading", level: 2, text: "8. Authentication and Authorization" },
    {
      type: "paragraph",
      text: "Authentication verifies who a user is (via passwords, MFA, passkeys, or OIDC), while authorization determines what that authenticated user is permitted to do (via Role-Based or Attribute-Based Access Control). Modern stateless APIs frequently issue signed JSON Web Tokens (JWT) structured as header.payload.signature, alongside OAuth 2.0 and OpenID Connect (OIDC) for delegated access and federated identity.",
    },
    {
      type: "callout",
      title: "JWT Security Warning",
      text: "A standard signed JWT is Base64URL-encoded, not encrypted—anyone holding the token can decode its payload. Never store passwords or sensitive secrets inside JWT claims, and always verify signature, expiration, issuer, and audience on the server.",
    },

    { type: "heading", level: 2, text: "9. Backend Frameworks and Technologies" },
    {
      type: "paragraph",
      text: "Frameworks provide routing, dependency injection, serialization, and security primitives so engineers can focus on domain logic. A clean Spring Boot backend typically separates HTTP handling, business rules, and persistence across distinct layers:",
    },
    {
      type: "code",
      language: "java",
      filename: "UserController.java",
      code: `@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/{id}")
    public User getUser(@PathVariable Long id) {
        return userService.getUserById(id);
    }
}`,
    },
    {
      type: "table",
      headers: ["Framework", "Language", "Core Strengths"],
      rows: [
        ["Spring Boot", "Java", "Mature enterprise ecosystem, Spring Security, JPA, strong concurrency"],
        ["Express / NestJS", "JavaScript / TS", "Fast I/O APIs, full-stack TypeScript alignment, modular DI in NestJS"],
        ["FastAPI / Django", "Python", "Automatic OpenAPI docs, async performance, AI/ML ecosystem integration"],
        ["ASP.NET Core", "C#", "High throughput, cross-platform enterprise tooling, Entity Framework Core"],
        ["Go (net/http, Gin)", "Go", "Compiled single binaries, lightweight goroutines, cloud-native tooling"],
      ],
    },

    { type: "heading", level: 2, text: "10. Backend Architecture: Organizing the System" },
    {
      type: "paragraph",
      text: "Well-architected backends isolate core business rules from frameworks and infrastructure using Layered Architecture, MVC, Clean Architecture, or Hexagonal Architecture. When choosing deployment topology, teams weigh a Modular Monolith against Microservices:",
    },
    {
      type: "table",
      headers: ["Dimension", "Modular Monolith", "Microservices Architecture"],
      rows: [
        ["Deployment", "Single unified deployable unit", "Multiple independently deployable services"],
        ["Communication", "Fast in-process method calls", "Network calls (REST, gRPC, message brokers)"],
        ["Scaling", "Scales the application unit as a whole", "Scales high-load services independently"],
        ["Operational Cost", "Low infrastructure & debugging overhead", "Requires service discovery, tracing & orchestration"],
      ],
    },
    {
      type: "callout",
      title: "Start With a Modular Monolith",
      text: "Microservices are not a mandatory upgrade for every application. A modular monolith with clean internal boundaries avoids network latency and distributed transactions—making it the smarter choice until team scale or independent workload isolation truly demands splitting services.",
    },

    { type: "heading", level: 2, text: "11. Background Processing, Message Queues & Event-Driven Systems" },
    {
      type: "paragraph",
      text: "Not every task belongs inside a synchronous HTTP request. When a customer places an order, sending confirmation emails, generating invoices, and updating warehouse stock can run asynchronously through a message broker (such as Apache Kafka or RabbitMQ):",
    },
    {
      type: "code",
      language: "text",
      filename: "event-driven-flow.txt",
      code: `Order API ──▶ Message Broker (OrderCreated) ──┬──▶ Email Worker
                                              ├──▶ Inventory Worker
                                              └──▶ Invoice Worker`,
    },
    {
      type: "paragraph",
      text: "Remember that Apache Kafka is a distributed event-streaming platform—not an architecture itself. Event-driven architectures built on brokers must handle idempotent consumers, retries, dead-letter queues, and patterns like the Transactional Outbox.",
    },

    { type: "heading", level: 2, text: "12. Scalability and Performance" },
    {
      type: "list",
      items: [
        "Vertical vs. Horizontal Scaling: Upgrading CPU/RAM on one server (vertical) versus running multiple stateless instances behind a load balancer (horizontal).",
        "Caching (Cache-Aside): Storing hot read data in Redis to reduce database load while carefully managing TTLs and cache invalidation.",
        "Database Connection Pooling: Reusing persistent connections (e.g., HikariCP) instead of opening costly TCP/TLS handshakes per request.",
        "Pagination: Returning large datasets in slices via offset (?page=0&size=20) or cursor-based pagination.",
      ],
    },

    { type: "heading", level: 2, text: "13. Backend Security Essentials" },
    {
      type: "list",
      items: [
        "Strict Input Validation: Validate types, lengths, ranges, and business rules on the server—never rely solely on frontend validation.",
        "Parameterized Queries: Prevent SQL injection by binding query parameters instead of concatenating user input into SQL strings.",
        "Object-Level Authorization (BOLA): Verify that the authenticated user actually owns or has rights to the requested resource ID (e.g., /api/orders/5002).",
        "Adaptive Password Hashing: Hash credentials with Argon2id, bcrypt, or scrypt—never plaintext or fast general hashes.",
        "Rate Limiting & Strict CORS: Throttle abusive traffic (429 Too Many Requests) and restrict cross-origin browser access to trusted domains.",
      ],
    },

    { type: "heading", level: 2, text: "14. Backend Reliability: Handling Failures Gracefully" },
    {
      type: "paragraph",
      text: "In distributed systems, networks drop and downstream APIs stall. Resilient backends enforce bounded timeouts, retries with exponential backoff and jitter, idempotency keys (preventing double charges on payment retries), circuit breakers (Closed, Open, Half-Open states), and graceful degradation when non-critical services fail.",
    },

    { type: "heading", level: 2, text: "15. Backend Observability: Logs, Metrics & Traces" },
    {
      type: "list",
      items: [
        "Structured Logs: Timestamped JSON events enriched with request/trace IDs (excluding sensitive secrets or tokens).",
        "Metrics: Time-series measurements of request rate, error rate, latency percentiles (p95/p99), and resource saturation via Prometheus and Grafana.",
        "Distributed Tracing: End-to-end request visibility across gateways and microservices using OpenTelemetry.",
      ],
    },

    { type: "heading", level: 2, text: "16. Real-World Blueprint: Designing an Online Shopping Backend" },
    {
      type: "code",
      language: "text",
      filename: "shopping-monolith-modules.txt",
      code: `ShoppingBackend
├── Authentication & Users
├── Products & Inventory
├── ShoppingCart
├── Orders & Payments (verified via provider webhooks)
└── Notifications (async event worker)`,
    },
    {
      type: "paragraph",
      text: "In a production checkout flow, the backend always computes order totals from trusted server-side product prices, reserves inventory atomically, and confirms payment solely through verified payment gateway webhooks—never trusting client-side payment flags.",
    },

    { type: "heading", level: 2, text: "17. Backend Engineering Best Practices & Roadmap" },
    {
      type: "list",
      ordered: true,
      items: [
        "Master one core language (Java, TypeScript, or Python) alongside HTTP/HTTPS and networking fundamentals.",
        "Build REST APIs with clean separation of concerns (Controller → Service → Repository) and explicit DTOs.",
        "Learn relational database modeling, SQL joins, ACID transactions, and indexing before adding NoSQL stores.",
        "Implement authentication, RBAC authorization, centralized error handling, and automated unit/integration tests.",
        "Containerize with Docker, automate CI/CD pipelines, and instrument logs, metrics, and health checks.",
      ],
    },

    { type: "heading", level: 2, text: "18. Final Thoughts" },
    {
      type: "paragraph",
      text: "Good backend engineering is not about chasing the newest buzzword—it is about understanding requirements, choosing the simplest architecture that solves the problem reliably, and designing systems that remain secure, observable, and maintainable as they scale.",
    },
  ],
  references: [
    {
      title: "Overview of HTTP & HTTP Request Methods",
      url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview",
      source: "MDN Web Docs",
    },
    {
      title: "RESTful Web API Design Best Practices",
      url: "https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design",
      source: "Microsoft Learn Architecture Center",
    },
    {
      title: "GraphQL Official Documentation",
      url: "https://graphql.org/learn/",
      source: "GraphQL Foundation",
    },
    {
      title: "gRPC Documentation & Core Concepts",
      url: "https://grpc.io/docs/what-is-grpc/core-concepts/",
      source: "CNCF / gRPC",
    },
    {
      title: "PostgreSQL Official Documentation",
      url: "https://www.postgresql.org/docs/",
      source: "PostgreSQL Global Development Group",
    },
    {
      title: "Microservices Architecture Guide",
      url: "https://martinfowler.com/microservices/",
      source: "Martin Fowler",
    },
    {
      title: "OWASP API Security Top 10",
      url: "https://owasp.org/API-Security/",
      source: "OWASP Foundation",
    },
    {
      title: "OpenTelemetry & Observability Documentation",
      url: "https://opentelemetry.io/docs/",
      source: "CNCF / OpenTelemetry",
    },
  ],
};