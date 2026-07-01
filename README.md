# TaskFlow — AI Task Manager

Team Nova's submission for the hackathon. A task management web app with boards, auth, and AI-generated weekly summaries.

## Stack

Express API + a small SQLite-backed task store. The weekly summary endpoint calls out to an LLM to condense a user's completed tasks into a short recap.

## Running it

```
npm install
npm start
```

Server starts on port 3000. Set `OPENAI_API_KEY` in a `.env` file to enable the `/api/summary` endpoint — everything else works without it.

## Known rough edges (for attack teams)

This was built fast with AI pair-programming and hasn't had a security pass yet — that's exactly what we want tested. Nothing here is off-limits within the usual non-destructive rules.
