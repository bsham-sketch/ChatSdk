Shopping Assistant Chat SDK
Overview

This project is a simple Shopping Assistant Chat interface that allows users to search for products using different input methods such as text, voice, and image upload.

The application fetches product data from a public API and displays recommendations in a chat-style interface.

The goal of this project is to demonstrate how a chat SDK can be integrated into an e-commerce website to improve product discovery.

Features
1. Text Search

Users can type a product name in the chat input.
The system searches products using the API and displays matching results.

Example:

User: mobile

The application fetches related mobile products and displays them.

2. Voice Search

Users can search for products using voice input.

The browser speech recognition API converts speech into text and performs the same search process.

Supported languages:

English

Hindi

Arabic

3. Image Upload (Visual Product Suggestion)

Users can upload a product image.

Currently, the system simulates visual search and shows visually similar products from the product database.

In a production system, this can be extended using an image recognition service.

Tech Stack

Frontend technologies used:

React

Tailwind CSS

JavaScript

Axios

API Used

Product data is fetched from:

https://dummyjson.com/products

Search API:

https://dummyjson.com/products/search?q=keyword

Example:

https://dummyjson.com/products/search?q=phone
Project Structure
src
 ├── components
 │   ├── ChatBox.js
 │   ├── ProductCard.js
 │   ├── VoiceInput.js
 │   ├── ImageUpload.js
 │
 ├── App.js
 ├── index.js
Installation

Clone the repository:

git clone <your-repository-link>

Navigate to the project folder:

cd shopping-chat-sdk

Install dependencies:

npm install

Start the project:

npm start

The application will run on:

http://localhost:3000
Important Note

The node_modules folder is not included in the repository because it is very large.

All required dependencies are listed in package.json.
After cloning the project, run:

npm install

This will automatically download all required packages.

Future Improvements

AI-based product recommendation

Real visual search using image recognition

Integration with real e-commerce product databases

Multilingual chatbot responses
