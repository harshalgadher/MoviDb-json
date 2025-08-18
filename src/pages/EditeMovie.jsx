import { Link, Navigate, useNavigate, useParams } from "react-router-dom"
import { useEffect, useState } from "react";
import { Plus, Upload, Edit } from "lucide-react";
import axios from "axios";
import { toast } from "react-toastify";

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

  const [error, setError] = useState({})
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();
  const URL = "http://localhost:6001/movies"

  const isEditMode = !!id;

  const fetchData = async () => {
    if (!id) return;

    try {
      setLoading(true);
      let res = await axios.get(URL);
      console.log(res);

      const movie = res.data.find((data) => data.id == id);

      if (movie) {
        setInput({
          title: movie.title || "",
          img_url: movie.img_url || "",
          genres: movie.genres || "",
          description: movie.description || "",
          r_date: movie.r_date || "",
          duration: movie.duration || "",
          rating: movie.rating || "",
          director: movie.director || "",
        });
      } else {
        toast.error("Movie not found!");
        navigate('/allmovies');
      }
    } catch (error) {
      console.error("Failed to fetch movie:", error);
      toast.error("Failed to fetch movie data");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, [id])

  console.log(input)

  const handleChange = (e) => {
    setInput({ ...input, [e.target.id]: e.target.value });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    const allErrors = {};
    if (input.title.trim() === "") allErrors.title = "Title is required";
    if (input.img_url.trim() === "") allErrors.img_url = "Image URL is required";
    if (input.genres.trim() === "") allErrors.genres = "Genres is required";
    if (input.description.trim() === "") allErrors.description = "Description is required";
    if (input.r_date.trim() === "") allErrors.r_date = "Release date is required";
    if (input.duration.trim() === "") allErrors.duration = "Duration is required";
    if (input.rating.trim() === "") allErrors.rating = "Rating is required";
    if (input.director.trim() === "") allErrors.director = "Director is required";

    setError(allErrors);

    if (Object.keys(allErrors).length === 0) {
      try {
        setLoading(true);

        if (isEditMode) {
          // Update existing movie
          await axios.put(`${URL}/${id}`, input);
          toast.success("Movie updated successfully!");
        } else {
          await axios.post(URL, input);
          toast.success("Movie added successfully!");
        }

        if (!isEditMode) {
          setInput({
            title: "", img_url: "", genres: "", description: "",
            r_date: "", duration: "", rating: "", director: ""
          });
        }

        navigate('/allmovies');
      } catch (error) {
        console.error(`Failed to ${isEditMode ? 'update' : 'add'} movie:`, error);
        toast.error(`Failed to ${isEditMode ? 'update' : 'add'} movie. Please check if JSON server is running.`);
      } finally {
        setLoading(false);
      }
    }
  };

  if (loading && isEditMode) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-red-600 mx-auto"></div>
          <p className="mt-4 text-gray-300">Loading movie data...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div className="min-h-screen bg-black text-white">
          <div className="bg-black border-b border-gray-800">
            <div className="max-w-6xl mx-auto flex items-center justify-between">
              <Link to={'/home'} className="text-2xl font-bold text-red-600">
                <img src="/netflix.png" alt="" width={"150px"} />
              </Link>
              <div className="flex items-center space-x-6">
                <span className="text-gray-300">Admin Panel</span>
                <div className="w-8 h-8 rounded-lg"><img src="/profile-logo-2.jpg" alt="" className="rounded-sm" /></div>
              </div>
            </div>
          </div>

          <div className="max-w-5xl mx-auto px-6 py-8">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-white mb-2 underline">
                {isEditMode ? 'Edit Movie' : 'Add New Movie'}
              </h2>
            </div>

            <div className="bg-gray-900 rounded-lg border border-gray-800">
              <div className="p-8">
                <div className="grid grid-cols-1 gap-8">

                  <div className="lg:col-span-1">
                    <label className="block text-sm font-semibold text-gray-300 mb-4">
                      Movie Image URL
                    </label>
                    <input
                      type="url"
                      id="img_url"
                      onChange={handleChange}
                      value={input.img_url}
                      placeholder="Enter Movie Img URL.."
                      className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-md text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition-all"
                    />
                    {error.img_url ? (
                      <p className="text-xs text-red-600 mt-2">{error.img_url}</p>
                    ) : (
                      <p className="text-xs text-gray-500 mt-2">
                        Enter the image URL for this movie poster
                      </p>
                    )}
                  </div>
                </div>
                <div className="lg:col-span-1 py-3">
                  {input.img_url ? (
                    <div className="flex justify-center align-middle">
                      <div className="">
                        <img src={input.img_url} alt="Movie poster" className="w-full max-w-sm h-80 object-cover rounded-lg" />
                      </div>
                    </div>
                  ) : (
                    <div className="relative group pb-3">
                      <div className="w-full h-80 bg-gray-800 border-2 border-dashed border-gray-600 rounded-lg">
                        <div className="flex flex-col items-center justify-center h-full text-gray-400 group-hover:text-red-400 transition-colors">
                          <div className="bg-red-600 p-4 rounded-full mb-4">
                            <Upload size={24} className="text-white" />
                          </div>
                          <p className="text-sm font-medium">ADD Movie URL to see image</p>
                          <p className="text-xs text-gray-500 mt-1">Recommended: 600x900px</p>
                          <p className="text-xs text-gray-500">PNG, JPG format</p>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="lg:col-span-2 space-y-6">

                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-3">
                        Movie Title *
                      </label>
                      <input
                        type="text"
                        value={input.title}
                        id="title"
                        onChange={handleChange}
                        placeholder="Enter movie title"
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-md text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition-all"
                      />
                      {error.title && (<p className="text-xs text-red-600 mt-2">{error.title}</p>)}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-3">
                        Description
                      </label>
                      <textarea
                        value={input.description}
                        id="description"
                        onChange={handleChange}
                        rows="4"
                        placeholder="Enter compelling movie description that will hook viewers..."
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-md text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent resize-none transition-all"
                      ></textarea>
                      {error.description && (<p className="text-xs text-red-600 mt-2">{error.description}</p>)}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-3">
                          Release Year
                        </label>
                        <input
                          type="number"
                          placeholder="2024"
                          min="1990"
                          max="2050"
                          value={input.r_date}
                          id="r_date"
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-md text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition-all"
                        />
                        {error.r_date && (<p className="text-xs text-red-600 mt-2">{error.r_date}</p>)}
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-3">
                          Duration
                        </label>
                        <input
                          type="text"
                          value={input.duration}
                          id="duration"
                          onChange={handleChange}
                          placeholder="2h 30m"
                          className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-md text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition-all"
                        />
                        {error.duration && (<p className="text-xs text-red-600 mt-2">{error.duration}</p>)}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-3">
                          Genres
                        </label>
                        <select value={input.genres} id="genres" onChange={handleChange} className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition-all">
                          <option value="" className="bg-gray-800">Select primary genre</option>
                          <option value="action" className="bg-gray-800">Action & Adventure</option>
                          <option value="comedy" className="bg-gray-800">Comedy</option>
                          <option value="drama" className="bg-gray-800">Drama</option>
                          <option value="horror" className="bg-gray-800">Horror</option>
                          <option value="romance" className="bg-gray-800">Romance</option>
                          <option value="sci-fi" className="bg-gray-800">Sci-Fi & Fantasy</option>
                          <option value="thriller" className="bg-gray-800">Thriller</option>
                          <option value="documentary" className="bg-gray-800">Documentary</option>
                        </select>
                        {error.genres && (<p className="text-xs text-red-600 mt-2">{error.genres}</p>)}
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-3">
                          Maturity Rating
                        </label>
                        <select value={input.rating} id="rating" onChange={handleChange} className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition-all">
                          <option value="" className="bg-gray-800">Select rating</option>
                          <option value="1" className="bg-gray-800">G - General Audiences</option>
                          <option value="2" className="bg-gray-800">PG - Parental Guidance</option>
                          <option value="3" className="bg-gray-800">PG-13 - Parents Strongly Cautioned</option>
                          <option value="4" className="bg-gray-800">R - Restricted</option>
                          <option value="5" className="bg-gray-800">NC-17 - Adults Only</option>
                        </select>
                        {error.rating && (<p className="text-xs text-red-600 mt-2">{error.rating}</p>)}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-3">
                        Director
                      </label>
                      <input
                        type="text"
                        value={input.director}
                        id="director"
                        onChange={handleChange}
                        placeholder="Christopher Nolan"
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-md text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition-all"
                      />
                      {error.director && (<p className="text-xs text-red-600 mt-2">{error.director}</p>)}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-3">
                        Netflix Categories
                      </label>
                      <div className="flex flex-wrap gap-3">
                        {['Trending Now', 'Popular on Netflix', 'Award Winners', 'Critically Acclaimed', 'Netflix Originals'].map((tag) => (
                          <button
                            key={tag}
                            type="button"
                            className="px-5 py-3 bg-gray-800 border border-gray-600 rounded-full text-xs text-gray-300 hover:bg-red-600 hover:border-red-600 hover:text-white transition-all">
                            {tag}
                          </button>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>
              </div>

              <div className="px-8 py-6 bg-gray-800 border-t border-gray-700 rounded-b-lg">
                <div className="flex justify-end space-x-4">
                  <button
                    type="button"
                    onClick={() => navigate('/allmovies')}
                    className="px-6 py-3 text-sm font-bold text-gray-300 bg-gray-700 border border-gray-600 rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-all">
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-6 py-3 text-sm font-bold text-white bg-red-600 border border-transparent rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-600 flex items-center space-x-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed">
                    {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        <span>{isEditMode ? 'Updating...' : 'Adding...'}</span>
                      </>
                    ) : (
                      <>
                        {isEditMode ? <Edit size={16} /> : <Plus size={16} />}
                        <span>{isEditMode ? 'Update Movie' : 'Add to Netflix'}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}

export default AddMovie;