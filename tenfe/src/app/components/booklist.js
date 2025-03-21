// Grid layout component that fetches and displays books
"use client";
import { useState, useEffect } from 'react';
import Book from "./book";

export default function BookList () {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBooks = async () => {
      try {        
        setLoading(true);
        /*
        // Replace with your actual API endpoint
        const response = await fetch('https://api.example.com/books');
        
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        
        const data = await response.json();*/
        const data = [
            {id: 1, title: "Lord of the rings", author: "JRR Tolkien"},
            {id: 2, title: "Artemisa", author: "Andy Weir"},
            {id: 3, title: "Dune", author: "Orson Scott Card"}
        ];
        setBooks(data);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching books:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mx-auto max-w-md mt-10">
        <p>Error loading books: {error}</p>
        <p>Please try again later</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Book Collection</h1>
      
      {books.length === 0 ? (
        <p className="text-gray-600">No books found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {books.map((book) => (
            <Book 
              key={book.id} 
              title={book.title} 
              author={book.author} 
            />
          ))}
        </div>
      )}
    </div>
  );
};