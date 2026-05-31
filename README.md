<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:2458D3,100:7C3AED&height=220&section=header&text=EventFlow&fontSize=58&fontColor=ffffff&fontAlignY=38&desc=Fullstack%20Event%20Management%20%26%20Participant%20Registration%20System&descSize=18&descAlignY=58" alt="EventFlow Banner" />

<br />

<img src="https://readme-typing-svg.demolab.com?font=Inter&weight=700&size=24&duration=2800&pause=900&color=2458D3&center=true&vCenter=true&width=720&lines=Create+and+manage+events;Register+participants+online;Control+available+seats+automatically;Built+with+Vue%2C+Vite%2C+Express+and+SQLite" alt="Typing animation" />

<br />

![Vue](https://img.shields.io/badge/Vue.js-3.x-42b883?style=for-the-badge\&logo=vue.js\&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.x-646CFF?style=for-the-badge\&logo=vite\&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge\&logo=node.js\&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-Database-003B57?style=for-the-badge\&logo=sqlite\&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-Testing-6E9F18?style=for-the-badge\&logo=vitest\&logoColor=white)

</div>

---

## About

**EventFlow** is a fullstack web application for event management and online participant registration.

The system allows administrators to create and manage events, while users can browse upcoming events, open event details and register for available seats.
EventFlow automatically tracks participant count, prevents overbooking and keeps event data synchronized between the client interface and the backend API.

The project is built with a clean SPA architecture, separated frontend and backend layers, REST API communication, local SQLite persistence and automated testing.

---

## Core Features

* Event creation, editing and deletion
* Upcoming events list sorted by event date
* Event details page
* Online participant registration
* Automatic available seat calculation
* Registration blocking when capacity is reached
* Duplicate email protection for each event
* Registered participants panel
* Auto-refreshing participant list
* Success message generation after registration
* REST API based data exchange
* SPA navigation without full page reload
* Responsive interface for different screen sizes
* Unit and API tests with Vitest

---

## Tech Stack

<table>
  <tr>
    <td><strong>Frontend</strong></td>
    <td>Vue.js, Vite, Vue Router, Axios, CSS</td>
  </tr>
  <tr>
    <td><strong>Backend</strong></td>
    <td>Node.js, Express.js, SQLite</td>
  </tr>
  <tr>
    <td><strong>Database</strong></td>
    <td>SQLite with automatic schema initialization</td>
  </tr>
  <tr>
    <td><strong>Testing</strong></td>
    <td>Vitest, Vue Test Utils, Supertest</td>
  </tr>
  <tr>
    <td><strong>Code Quality</strong></td>
    <td>SonarQube configuration</td>
  </tr>
</table>

---

## Interface

The interface is designed as a lightweight event dashboard.

It includes a gradient hero section, clean navigation, soft cards, status badges, responsive grids and clear action buttons.
The user flow is simple and direct. A user can open the event list, view details and complete registration in a few steps.

Main screens include:

* Events page
* Admin dashboard
* Event creation form
* Event details page
* Participant registration form
* Registered participants panel
* Not found page

---

## Architecture

EventFlow uses a separated fullstack architecture.

```text
Vue SPA
  ↓
Axios API Layer
  ↓
Express REST API
  ↓
Service Layer
  ↓
Repository Layer
  ↓
SQLite Database
```

The frontend is responsible for rendering the interface, handling user interaction and sending async requests.
The backend is responsible for validation, business rules, database operations and registration safety.

This structure keeps the project modular, testable and easy to extend.

---

## Project Structure

```text
event-registration-system/
│
├── backend/
│   ├── src/
│   │   ├── db/
│   │   │   └── database.js
│   │   ├── repositories/
│   │   │   └── eventRepository.js
│   │   ├── routes/
│   │   │   ├── events.routes.js
│   │   │   └── registrations.routes.js
│   │   ├── services/
│   │   │   └── eventService.js
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── tests/
│   │   ├── api.test.js
│   │   └── eventService.test.js
│   │
│   ├── package.json
│   └── vitest.config.js
│
├── src/
│   ├── api/
│   │   ├── client.js
│   │   └── eventsApi.js
│   │
│   ├── assets/
│   │   └── styles.css
│   │
│   ├── components/
│   │   ├── EventCard.vue
│   │   ├── EventForm.vue
│   │   ├── ParticipantList.vue
│   │   └── RegistrationForm.vue
│   │
│   ├── router/
│   │   └── index.js
│   │
│   ├── services/
│   │   └── eventUtils.js
│   │
│   ├── tests/
│   │   ├── api.test.js
│   │   ├── EventCard.test.js
│   │   ├── eventUtils.test.js
│   │   ├── RegistrationForm.test.js
│   │   └── router.test.js
│   │
│   ├── views/
│   │   ├── AdminView.vue
│   │   ├── EventDetailsView.vue
│   │   ├── EventListView.vue
│   │   └── NotFoundView.vue
│   │
│   ├── App.vue
│   └── main.js
│
├── index.html
├── package.json
├── vite.config.js
├── sonar-project.properties
└── README.md
```

---

## Database Design

The application uses two core tables.

### Events

Stores event information.

```text
id
title
description
location
eventDate
capacity
createdAt
updatedAt
```

### Participants

Stores registered participants.

```text
id
eventId
fullName
email
phone
registeredAt
```

Each participant is linked to one event.
A unique constraint prevents the same email from being registered twice for the same event.

---

## API Overview

### Health Check

```http
GET /api/health
```

Returns backend service status.

---

### Events

```http
GET /api/events
```

Returns all events sorted by date.

```http
GET /api/events/:id
```

Returns details of one event.

```http
POST /api/events
```

Creates a new event.

```http
PUT /api/events/:id
```

Updates an existing event.

```http
DELETE /api/events/:id
```

Deletes an event.

---

### Participants

```http
GET /api/events/:id/participants
```

Returns participants registered for the selected event.

```http
POST /api/events/:id/register
```

Registers a participant for the selected event.

---

## Registration Flow

The registration process is handled on the backend to keep data consistent.

Before saving a participant, the system checks:

* whether the event exists
* whether participant data is valid
* whether the email is already registered for this event
* whether the event still has available seats

If validation passes, the participant is saved and the event data is updated.

```text
Registration request
  ↓
Validate participant data
  ↓
Check event existence
  ↓
Check duplicate email
  ↓
Check available seats
  ↓
Save participant
  ↓
Return updated event and success message
```

The operation uses a database transaction to prevent incorrect registration when multiple requests are processed.

---

## Getting Started

### Prerequisites

Make sure the following tools are installed:

* Node.js
* npm
* Git

---

## Installation

Clone the repository.

```bash
git clone https://github.com/your-username/event-registration-system.git
cd event-registration-system
```

Install frontend dependencies.

```bash
npm install
```

Install backend dependencies.

```bash
cd backend
npm install
cd ..
```

---

## Environment Setup

Create a `.env` file inside the `backend` folder.

```env
PORT=3000
DB_FILE=./data/events.sqlite
CLIENT_ORIGIN=http://localhost:5173
```

The SQLite database file is created automatically when the backend starts.

---

## Running the Project

Start the backend server.

```bash
cd backend
npm run dev
```

Backend will be available at:

```text
http://localhost:3000
```

Start the frontend in another terminal.

```bash
npm run dev
```

Frontend will be available at:

```text
http://localhost:5173
```

Health check endpoint:

```text
http://localhost:3000/api/health
```

---

## Testing

Run frontend tests.

```bash
npm run test
```

Run backend tests.

```bash
cd backend
npm run test
```

Run frontend test coverage.

```bash
npm run test:coverage
```

Run backend test coverage.

```bash
cd backend
npm run test:coverage
```

The test suite covers:

* event validation
* participant validation
* available seat calculation
* registration availability
* event sorting
* API requests
* Vue components
* registration form behavior
* router navigation
* duplicate registration protection
* capacity limit protection

---

## Code Quality

The project includes a SonarQube configuration file.

```text
sonar-project.properties
```

It can be used to analyze:

* code complexity
* duplicated code
* potential defects
* test coverage
* frontend and backend source quality

Generate coverage before running analysis.

```bash
npm run test:coverage
cd backend
npm run test:coverage
```

Run SonarQube scanner.

```bash
sonar-scanner
```

---

## Performance Decisions

The application was structured to stay fast and maintainable.

Key decisions include:

* reusable Vue components
* separated API client layer
* backend-side event sorting
* frontend utility functions
* lightweight SQLite persistence
* automatic interval cleanup
* minimal shared state
* responsive CSS without heavy UI frameworks

These choices reduce unnecessary complexity and keep the application easy to understand.

---

## Available Scripts

### Frontend

```bash
npm run dev
npm run build
npm run preview
npm run test
npm run test:coverage
```

### Backend

```bash
npm run dev
npm run start
npm run test
npm run test:coverage
```

---

## Status

The application includes the complete core flow for event management and participant registration.

Implemented functionality:

* event management dashboard
* event list page
* event details page
* participant registration
* automatic capacity control
* participant list refresh
* REST API
* SQLite database
* responsive UI
* automated tests

---

## Author

<div align="center">

Developed with focus on clean architecture, reliable registration logic and modern fullstack development.

<br />

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:7C3AED,100:2458D3&height=120&section=footer" alt="Footer wave" />

</div>
