## Project Structure

This project is a monorepo with a Node.js backend and a React frontend.

- **`/` (root)**: The root directory contains the backend server code and configuration files.
- **`/client`**: This directory contains the React frontend application, created with Vite.

## Development

### Backend

The backend is an Express server. The main file is `server.js`. To add new API endpoints, edit this file.

### Frontend

The frontend is a React application. The main component is `client/src/App.jsx`. When adding new components, please create them in the `client/src/components` directory.

### Connecting Frontend and Backend

The frontend uses a proxy to communicate with the backend API. The proxy is configured in `client/vite.config.js`. All API requests should be made to `/api/...` to be correctly proxied to the backend.

## Testing

There are currently no tests. When adding tests, please follow these guidelines:

- **Backend tests**: Use a testing framework like Jest or Mocha. Place test files in a `__tests__` directory in the root.
- **Frontend tests**: Use a testing framework like Vitest or React Testing Library. Place test files in the `client/src/` directory, with a `.test.jsx` extension.
