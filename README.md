# OTP Service

A simple OTP verification service built with Node.js, TypeScript, Express, and Redis.  
Supports AWS Lambda deployment via Serverless Framework v4.

---

## Features

- REST API endpoints:
  - `POST /api/send-otp` → generate and store a 6-digit OTP in Redis (TTL 5 min)
  - `POST /api/verify-otp` → verify OTP
- Uses Redis Cloud or any Redis instance
- Structured logging with `pino-http` and request IDs
- Fetch Redis URL from `.env` locally or AWS Systems Manager Parameter Store in Lambda
- Compatible with **Serverless v4** and Node.js 20

---

## Prerequisites

- Node.js 18+ / 20+
- npm or yarn
- Redis instance (cloud or local)
- AWS account and CLI configured
- Serverless Framework v4

---

## Project Setup

```bash
# Clone repository
git clone <repo-url>
cd otp-service

# Install dependencies
npm install

# Optional: install Serverless globally
npm install -g serverless
```
