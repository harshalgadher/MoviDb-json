import React, { useState, useRef, useMemo } from "react";
import JoditEditor from "jodit-react";

const AddMovie = () => {
  const [input, setInput] = useState({
    title: "",
    img_url: "",
    genres: "",
    description: "",
    r_date: "",
    duration: "",
    rating: "",
    director: "",
  });

  const [error, setError] = useState({});
  const editor = useRef(null);

  // Jodit Config
  const config = useMemo(
    () => ({
      readonly: false,
      theme: "dark", // dark mode
      placeholder: "Write movie description here...",
      minHeight: 300,
      toolbarAdaptive: false,
      toolbarSticky: false,
      buttons: [
        "bold",
        "italic",
        "underline",
        "strikethrough",
        "|",
        "ul",
        "ol",
        "link",
        "image",
        "|",
        "align",
        "fontsize",
        "brush",
        "paragraph",
        "|",
        "undo",
        "redo",
        "fullscreen",
      ],
    }),
    []
  );

  const validate = () => {
    const newError = {};
    if (!input.title) newError.title = "Title is required";
    if (!input.img_url) newError.img_url = "Image URL is required";
    if (!input.genres) newError.genres = "Genres are required";
    if (!input.description) newError.description = "Description is required";
    if (!input.r_date) newError.r_date = "Release date is required";
    if (!input.duration) newError.duration = "Duration is required";
    if (!input.rating) newError.rating = "Rating is required";
    if (!input.director) newError.director = "Director is required";
    setError(newError);
    return Object.keys(newError).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    console.log("Submitted Movie Data:", input);

    // reset
    setInput({
      title: "",
      img_url: "",
      genres: "",
      description: "",
      r_date: "",
      duration: "",
      rating: "",
      director: "",
    });
  };

  return (
    <div className="min-h-screen bg-black text-white py-10 px-6">
      <h1 className="text-3xl font-bold mb-8 text-center">Add Movie</h1>

      <form
        onSubmit={handleSubmit}
        className="max-w-2xl mx-auto bg-gray-900 rounded-xl shadow-lg p-6 space-y-6"
      >
        {/* Title */}
        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">
            Title *
          </label>
          <input
            type="text"
            value={input.title}
            onChange={(e) => setInput({ ...input, title: e.target.value })}
            className="w-full px-4 py-2 rounded-md bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-red-500"
          />
          {error.title && (
            <p className="text-xs text-red-600 mt-2">{error.title}</p>
          )}
        </div>

        {/* Image URL */}
        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">
            Image URL *
          </label>
          <input
            type="text"
            value={input.img_url}
            onChange={(e) => setInput({ ...input, img_url: e.target.value })}
            className="w-full px-4 py-2 rounded-md bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-red-500"
          />
          {error.img_url && (
            <p className="text-xs text-red-600 mt-2">{error.img_url}</p>
          )}
        </div>

        {/* Genres */}
        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">
            Genres *
          </label>
          <input
            type="text"
            value={input.genres}
            onChange={(e) => setInput({ ...input, genres: e.target.value })}
            className="w-full px-4 py-2 rounded-md bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-red-500"
          />
          {error.genres && (
            <p className="text-xs text-red-600 mt-2">{error.genres}</p>
          )}
        </div>

        {/* Description with JoditEditor */}
        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">
            Description *
          </label>
          <div className="border border-gray-700 rounded-md overflow-hidden">
            <JoditEditor
              ref={editor}
              value={input.description}
              config={config}
              tabIndex={1}
              onBlur={(newContent) =>
                setInput({ ...input, description: newContent })
              }
            />
          </div>
          {error.description && (
            <p className="text-xs text-red-600 mt-2">{error.description}</p>
          )}
        </div>

        {/* Release Date */}
        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">
            Release Date *
          </label>
          <input
            type="date"
            value={input.r_date}
            onChange={(e) => setInput({ ...input, r_date: e.target.value })}
            className="w-full px-4 py-2 rounded-md bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-red-500"
          />
          {error.r_date && (
            <p className="text-xs text-red-600 mt-2">{error.r_date}</p>
          )}
        </div>

        {/* Duration */}
        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">
            Duration (mins) *
          </label>
          <input
            type="number"
            value={input.duration}
            onChange={(e) => setInput({ ...input, duration: e.target.value })}
            className="w-full px-4 py-2 rounded-md bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-red-500"
          />
          {error.duration && (
            <p className="text-xs text-red-600 mt-2">{error.duration}</p>
          )}
        </div>

        {/* Rating */}
        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">
            Rating (1-10) *
          </label>
          <input
            type="number"
            min="1"
            max="10"
            value={input.rating}
            onChange={(e) => setInput({ ...input, rating: e.target.value })}
            className="w-full px-4 py-2 rounded-md bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-red-500"
          />
          {error.rating && (
            <p className="text-xs text-red-600 mt-2">{error.rating}</p>
          )}
        </div>

        {/* Director */}
        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">
            Director *
          </label>
          <input
            type="text"
            value={input.director}
            onChange={(e) => setInput({ ...input, director: e.target.value })}
            className="w-full px-4 py-2 rounded-md bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-red-500"
          />
          {error.director && (
            <p className="text-xs text-red-600 mt-2">{error.director}</p>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg transition duration-300"
        >
          Add Movie
        </button>
      </form>
    </div>
  );
};

export default AddMovie;
