# AI-Powered LMS Search Prototype

This is a prototype for an AI-powered search feature in an LMS (Learning Management System) project. It uses OpenAI's API to perform intelligent searches on course data.

## Features

- AI-powered course search using natural language queries
- RESTful API endpoint for search functionality
- Simple web interface for testing the search

## Prerequisites

- Node.js (v14 or higher)
- OpenAI API key

## Setup

1. Clone or download this project.

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file in the root directory and add your OpenAI API key:
   ```
   OPENAI_API_KEY=your_openai_api_key_here
   ```

4. Start the server:
   ```
   npm start
   ```

   The server will run on `http://localhost:3000`.

## Usage

### Web Interface

1. Open `index.html` in your web browser.
2. Enter a search query (e.g., "machine learning for beginners").
3. Click the "Search" button.
4. View the AI-matched courses in the results section.

### API Usage

You can also use the API directly:

- **Endpoint:** `POST /search`
- **Content-Type:** `application/json`
- **Body:** `{"query": "your search query here"}`

Example using curl:
```bash
curl -X POST http://localhost:3000/search \
  -H "Content-Type: application/json" \
  -d '{"query": "web development courses"}'
```

## Sample Queries

Try these sample queries to test the AI search:
- "beginner machine learning"
- "advanced data structures"
- "web development with react"
- "database design"
- "cybersecurity basics"

## Files

- `api_server.js`: Express server with search endpoint
- `ai_search.js`: AI search logic using OpenAI
- `courses.json`: Sample course data
- `index.html`: Simple web interface for testing
- `package.json`: Project dependencies and scripts

## Next Steps

This is a basic prototype. For a full LMS implementation, consider:
- User authentication
- Database integration (e.g., MongoDB, PostgreSQL)
- More advanced AI features (embeddings, recommendations)
- Frontend framework (React, Vue.js)
- Pagination and filtering
- Course enrollment functionality
