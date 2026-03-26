# Vidtube

Vidtube is a Node.js backend project inspired by YouTube. It provides APIs for user accounts, authentication, videos, playlists, likes, subscriptions, comments, tweets, channel dashboards, and health checks.

The project is built with Express, MongoDB, Mongoose, JWT-based authentication, Multer for file uploads, and Cloudinary for media storage.

## Features

- User registration and login
- Access token and refresh token flow
- Secure cookie-based authentication support
- Avatar and cover image uploads
- Channel profile and watch history APIs
- Video publishing and video management
- Playlist management
- Like system for videos, comments, and tweets
- Subscription APIs
- Tweet-style post APIs
- Dashboard and health check endpoints

## Tech Stack

- Node.js
- Express
- MongoDB
- Mongoose
- JWT
- Multer
- Cloudinary
- bcrypt
- cookie-parser
- cors

## Project Structure

```text
vidtube/
├── public/
│   └── temp/                # Temporary upload storage
├── src/
│   ├── app.js               # Express app configuration
│   ├── index.js             # Server entry point
│   ├── constant.js          # Shared constants
│   ├── controllers/         # Route handlers
│   ├── db/                  # Database connection
│   ├── middlewares/         # Auth, upload, error middleware
│   ├── models/              # Mongoose models
│   ├── routes/              # API routes
│   └── utils/               # Helpers and response utilities
├── .env
├── package.json
└── readme.md
```

## Installation

1. Clone the repository.
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the project root.
4. Start the development server:

```bash
npm run dev
```

To run in normal mode:

```bash
npm start
```

## Environment Variables

Create a `.env` file and add the following variables:

```env
PORT=8000
CORS_ORIGIN=*
MONGO_URL=your_mongodb_connection_string

ACCESS_TOKEN_SECRET=your_access_token_secret
ACCESS_TOKEN_EXPIRY=1d

REFRESH_TOKEN_SECRET=your_refresh_token_secret
REFRESH_TOKEN_EXPIRY=10d

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_SECRET=your_cloudinary_secret

NODE_ENV=development
```

## API Base URL

```text
http://localhost:8000/api/v1
```

## Available Routes

### Health Check

- `GET /healthcheck`

### Users

- `POST /users/register`
- `POST /users/login`
- `POST /users/refresh-token`
- `POST /users/logout`
- `POST /users/change-password`
- `GET /users/current-user`
- `PUT /users/update-account`
- `GET /users/channel/:username`
- `PATCH /users/avatar`
- `PATCH /users/cover-image`
- `GET /users/history`

### Videos

- `GET /videos`
- `POST /videos`
- `GET /videos/:videoId`
- `PATCH /videos/:videoId`
- `DELETE /videos/:videoId`
- `PATCH /videos/toggle/publish/:videoId`

### Tweets

- `POST /tweets`
- `GET /tweets/user/:userId`
- `PATCH /tweets/:tweetId`
- `DELETE /tweets/:tweetId`

### Subscriptions

- `GET /subscriptions/c/:channelId`
- `POST /subscriptions/c/:channelId`
- `GET /subscriptions/u/:subscriberId`

### Comments

- Comment routes are present in the project structure and intended to be served under `/comments`.

### Likes

- `POST /likes/toggle/v/:videoId`
- `POST /likes/toggle/c/:commentId`
- `POST /likes/toggle/t/:tweetId`
- `GET /likes/videos`

### Playlists

- `POST /playlist`
- `GET /playlist/:playlistId`
- `PATCH /playlist/:playlistId`
- `DELETE /playlist/:playlistId`
- `PATCH /playlist/add/:videoId/:playlistId`
- `PATCH /playlist/remove/:videoId/:playlistId`
- `GET /playlist/user/:userId`

### Dashboard

- `GET /dashboard/stats`
- `GET /dashboard/videos`

## Authentication

Protected routes use JWT authentication through:

- `Authorization: Bearer <token>`
- or cookies containing `accessToken`

Refresh tokens are used to issue new access tokens.

## File Uploads

The project uses Multer to store uploaded files temporarily in `public/temp`, then uploads them to Cloudinary.

Common upload fields:

- `avatar`
- `coverImage`
- video file fields depending on the route implementation

## Scripts

```bash
npm run dev
npm start
npm test
```

Note: the current `test` script is only a placeholder and does not run an automated test suite.

## Current Notes

- The codebase already includes the main API modules, but some filenames and imports are not fully consistent yet.
- This README documents the intended backend structure based on the existing implementation.

## Author

Sahil Patil
