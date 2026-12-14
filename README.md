# Task Management System API

A beginner-friendly REST API built with Node.js, Express.js, MongoDB and Mongoose. It supports task creation, retrieval, updating, deletion, filtering, searching, sorting and summary statistics.

## Features

- Create, read, update and delete tasks
- Validate task title, status and priority
- Filter by status and priority
- Search by task title
- Sort by creation date or due date
- Task summary counts
- JSON error responses
- MongoDB persistence

## Tech stack

Node.js, Express.js, MongoDB Atlas, Mongoose, dotenv, Nodemon and Postman.

## Setup

1. Install Node.js (LTS) and MongoDB Atlas access.
2. Download or clone this repository.
3. Open the project folder in VS Code.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Copy `.env.example` to a new file named `.env`.
6. Replace `MONGO_URI` with your MongoDB Atlas connection string. URL-encode special characters in the database password if needed.
7. Start in development mode:

   ```bash
   npm run dev
   ```

8. Open `http://localhost:3000`.

Never commit `.env` or share your database password.

## Environment variables

| Variable | Description |
| --- | --- |
| `PORT` | Server port (defaults to 3000) |
| `MONGO_URI` | MongoDB connection string |

## API endpoints

Base URL: `http://localhost:3000`

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/` | Server status |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get one task |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks/stats` | Task summary |

### Query parameters

- `status=Pending`, `status=In%20Progress`, or `status=Completed`
- `priority=Low`, `priority=Medium`, or `priority=High`
- `search=assignment` searches task titles
- `sort=latest`, `sort=oldest`, `sort=dueDate`, or `sort=-dueDate`

Example: `/api/tasks?status=Pending&priority=High&search=assignment&sort=latest`

### Example create request

POST `/api/tasks`

```json
{
  "title": "Complete Node.js Assignment",
  "description": "Build a REST API using Express",
  "priority": "High",
  "status": "Pending",
  "dueDate": "2026-12-20"
}
```

`title` is required. Status defaults to `Pending`; priority defaults to `Medium`. Description and dueDate are optional.

## Postman testing

Import `postman/Task-Management-System.postman_collection.json` into Postman. Run the requests in order. Create a task first, then copy its returned `_id` into the `taskId` collection variable to test get-one, update and delete.

## GitHub and deployment

- Keep `.env` out of Git.
- Add your real hosted API URL here after deployment.
- Configure `MONGO_URI` and `PORT` in the hosting provider's environment settings.
- Export your own tested Postman collection and capture screenshots of successful and error responses.

## AI usage note

AI assistance was used to help explain the project structure, draft and debug parts of the code, and prepare documentation. Review, test and understand the code before submission, and update this note to accurately describe your own use.
