# Jokes API Documentation

This is an Express.js API for managing jokes.

This is my project built entirely on my own using Node.js and Express.
It also serves as my personal learning notes, 
so the code may be simple and straightforward.

#### Features
- Accepts JSON data via POST requests.

- Contains a jokes file with all the jokes stored in one place.

- Lightweight and beginner-friendly.

#### Purpose
The main goal of this project is to practice:

- Setting up an Express server.

- Handling JSON requests and responses.

- Organizing data (jokes) in a separate file.

## Getting started

#### 1. Install dependencies
`npm install`

#### 2. Run the app
`node app.js`



## Base URL
```
http://localhost:3000
```

---

## **Endpoints**

### 1. Get a Random Joke
**GET** `/random`  
Returns a random joke from the list.

**Example Response:**
```json
{
  "id": 1,
  "jokeText": "Why did the chicken cross the road? To get to the other side!",
  "jokeType": "General"
}
```

---

### 2. Get Joke by ID
**GET** `/jokes/:id`  
Retrieves a specific joke by its ID.

**Example:**  
```
/jokes/4
```

---

### 3. Get Jokes by Type (Query Parameter)
**GET** `/filter?type={jokeType}`  
Filters jokes by type.

**Example:**  
```
/filter?type=Science
```

---

### 4. Add a New Joke
**POST** `/jokes`  
Adds a new joke.

**Request Body:**
```json
{
  "jokeText": "I told my computer I needed a break, and it said no problem — it will go to sleep.",
  "jokeType": "Tech"
}
```

---

### 5. Replace a Joke (PUT)
**PUT** `/jokes/:id`  
Replaces the entire joke with new content.

**Request Body:**
```json
{
  "jokeText": "This is a replacement joke.",
  "jokeType": "Funny"
}
```

---

### 6. Update a Joke (PATCH)
**PATCH** `/jokes/:id`  
Updates one or more fields of a joke.

**Request Body:**
```json
{
  "jokeText": "Updated joke text."
}
```

---

### 7. Delete a Joke
**DELETE** `/jokes/:id`  
Deletes a joke by its ID.

---

### 8. Delete All Jokes (Master Key Required)
**DELETE** `/all?key={masterKey}`  
Deletes all jokes if the correct master key is provided.

**Master Key Example:**
```
psrWJuyGSkn6kCGKVYGIQAA7U9EnzFVd-BCD91287E725BE844DC29D97FE639#
```

---

## **Key Notes**
- **Query Parameters:** Come after `?` in the URL (e.g., `/filter?type=Science`) → use `req.query`
- **Path Parameters:** Part of the URL path (e.g., `/jokes/:id`) → use `req.params.id`
- Middleware for parsing JSON is already included with `express.json()`.
