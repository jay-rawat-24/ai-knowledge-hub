# Knowledge Hub Application

## Overview
The Knowledge Hub is a secure application designed for users to create, manage, and summarize articles. It features user authentication, article CRUD functionality, and integration with a language model for summarization. The application is built with a modern tech stack, including a frontend developed using Vite.js and a backend powered by Node.js and Express.

## Features
- User authentication (registration and login)
- Article management (create, read, update, delete)
- Article summarization using a language model
- Responsive and user-friendly interface

## Tech Stack
- **Frontend**: Vite.js, React, TypeScript
- **Backend**: Node.js, Express, TypeScript, MongoDB
- **Containerization**: Docker

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- Docker and Docker Compose

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd knowledge-hub
   ```

2. **Backend Setup**
   - Navigate to the backend directory:
     ```bash
     cd backend
     ```
   - Install dependencies:
     ```bash
     npm install
     ```
   - Create a `.env` file based on the `.env.example` file and configure your environment variables.

3. **Frontend Setup**
   - Navigate to the frontend directory:
     ```bash
     cd ../frontend
     ```
   - Install dependencies:
     ```bash
     npm install
     ```

4. **Docker Setup**
   - In the root directory of the project, run:
     ```bash
     docker-compose up --build
     ```

### Usage
- Access the application at `http://localhost:3000`.
- Use the login interface to authenticate users.
- Manage articles through the dashboard.

### LLM Configuration
- Ensure you have the necessary API keys for the language model service you are using.
- Update the configuration in the backend service to integrate with the LLM provider.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.