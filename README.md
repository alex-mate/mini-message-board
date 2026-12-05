# Developer Message Board

A minimalist, terminal-inspired message board built with Node.js, Express and EJS as part of The Odin Project's Full Stack JavaScript curriculum.

The application allows users to browse messages, create new posts and view individual message details through a responsive interface inspired by classic developer terminals.

## Features

- Browse all submitted messages.
- Create and submit new messages.
- View individual message details.
- Automatic message timestamps.
- Dynamic routing using Express.
- Error handling for non-existent messages.
- Server-side rendering with EJS.
- Responsive, terminal-inspired user interface.

## Technologies Used

- **Node.js** — JavaScript runtime environment.
- **Express.js** — Backend framework and HTTP routing.
- **EJS** — Server-side templating engine.
- **HTML5** — Semantic page structure.
- **CSS3** — Custom styling and responsive layouts.
- **Git & GitHub** — Version control.

## Design

The interface is inspired by classic command-line terminals, featuring:

- Dark green colour palette.
- Monospace typography.
- Terminal-inspired navigation.
- Minimalist message cards.
- Responsive layouts for desktop and mobile devices.

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/alex-mate/mini-message-board.git
```

Navigate to the project directory:

```bash
cd mini-message-board
```

Install dependencies:

```bash
npm install
```

Start the application:

```bash
npm start
```

Open your browser and navigate to:

```text
http://localhost:3000
```

## Application Routes

| Method | Route          | Description                   |
| ------ | -------------- | ----------------------------- |
| GET    | `/`            | Display all messages          |
| GET    | `/new`         | Display the new message form  |
| POST   | `/new`         | Submit a new message          |
| GET    | `/message/:id` | Display an individual message |

## Learning Outcomes

This project provided practical experience with:

- Building a web server using Express.js.
- Handling HTTP GET and POST requests.
- Configuring Express middleware.
- Processing HTML form submissions.
- Working with request bodies and route parameters.
- Rendering dynamic content using EJS templates.
- Serving static assets.
- Redirecting users after form submissions.
- Handling invalid resource requests.

## Current Limitations

Messages are stored in memory rather than a persistent database. Newly submitted messages are therefore reset when the server restarts.

This is an intentional limitation aligned with the educational scope of the project.

## Testing

The main application flows were manually tested, including:

- Displaying existing messages.
- Submitting new messages.
- Viewing individual message details.
- Requesting non-existent messages.

## Acknowledgements

Developed as part of [The Odin Project](https://www.theodinproject.com/) — Full Stack JavaScript curriculum.

## Author

**Alex Mate**

- [GitHub](https://github.com/alex-mate)
- [Mate Code Studio](https://matecodestudio.com)
