# Parts List Client

React frontend for the Parts List / Parts Lifecycle Management
application. It provides the user interface for authentication and
managing parts through the backend API.

## Features

-   User login and registration
-   Protected pages for authenticated users
-   Parts list with search and lifecycle filters
-   View part details
-   Create and edit parts
-   Delete parts when permitted by the API
-   Navigation with React Router
-   API requests through Axios
-   User feedback for successful and failed actions (including toast
    notifications, if configured)

## Technology

-   React
-   React Router
-   React Bootstrap
-   Axios
-   React Toastify (if used in this project)

## Requirements

-   Node.js
-   npm
-   The `parts-list-api` backend running locally or at a configured API
    URL

## Getting Started

### 1. Clone the repository

``` bash
git clone <parts-list-client-repository-url>
cd parts-list-client
```

### 2. Install dependencies

``` bash
npm install
```

### 3. Configure the API URL

Check `src/services/api.js` and make sure the Axios base URL points to
the running backend. For example:

``` js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:4000/api"
});

export default api;
```

If the project uses environment variables for the API URL, configure the
appropriate frontend environment file instead.

### 4. Start the frontend

Run the script configured in `package.json`. Common commands are:

``` bash
npm start
```

For a Vite-based project, use:

``` bash
npm run dev
```

Open the local URL printed in the terminal.

## Backend Connection

This frontend requires the `parts-list-api` repository to be running.

By default, the API base URL may be:

``` text
http://localhost:4000/api
```

Make sure the URL and backend port match your API configuration.

## Authentication

-   Users log in through the backend authentication endpoints.
-   The returned JWT is stored by the frontend for authenticated
    requests.
-   The Axios request interceptor attaches the token as a bearer token.
-   Protected routes require an authenticated user.
-   Logging out clears the stored authentication information.

The API expects this header on protected requests:

``` http
Authorization: Bearer <your-token>
```

## Main Application Areas

The frontend includes navigation and pages for:

-   Home
-   Login and registration
-   Parts list
-   Part details
-   Add part
-   Edit part
-   Users (if enabled in the application)

## Part Lifecycle

The backend is responsible for enforcing lifecycle rules. The frontend
should display the API's success or error messages to the user.

The supported lifecycle progression is:

``` text
Prototype → Production → Obsolete
```

A part cannot move backwards. A `Prototype` part may move directly to
`Obsolete`. Only `Prototype` parts may be deleted. Changes to
`Production` part details require a revision update according to the
backend rules.

## Development Notes

-   Keep API calls in the frontend service layer rather than duplicating
    request logic across components.
-   Do not place backend secrets, such as the JWT signing secret, in the
    client repository.
-   The frontend must not be treated as the enforcement point for
    business rules; the backend validates requests.
-   Update the API base URL when deploying the client and API to
    different environments.

## Related Repository

Backend API: `parts-list-api`

Replace the repository URL placeholder above with the actual GitHub URL.
