import React, { useEffect, useState } from "react";
import Cards from "./Cards";
import axios from "axios";
import { Link } from "react-router-dom";

function Course() {
  const [book, setBook] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getBook = async () => {
      try {
        const res = await axios.get(
          "https://bookstore-1-25fb.onrender.com/book" // later replace with deployed URL
        );
        setBook(res.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    getBook();
  }, []);

  return (
    <div className="max-w-screen-2xl container mx-auto md:px-20 px-4">

     
      <div className="mt-24 text-center max-w-2xl mx-auto">
        <h1 className="text-3xl md:text-5xl font-bold leading-tight">
          Explore Our{" "}
          <span className="text-pink-500">Courses 📚</span>
        </h1>

        <p className="mt-6 text-gray-400">
          Discover a wide range of courses designed to help you learn new skills,
          grow your knowledge, and achieve your goals.
        </p>

        <Link to="/">
          <button className="mt-6 bg-pink-500 text-white px-6 py-2 rounded-lg hover:scale-105 transition">
            ← Back Home
          </button>
        </Link>
      </div>

     
      {loading && (
        <p className="text-center mt-10 text-gray-400">Loading courses...</p>
      )}

   
      {!loading && book.length === 0 && (
        <p className="text-center mt-10 text-gray-400">
          No courses available right now.
        </p>
      )}

      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {book.map((item) => (
          <Cards key={item._id} item={item} />
        ))}
      </div>

    </div>
  );
}

export default Course;
