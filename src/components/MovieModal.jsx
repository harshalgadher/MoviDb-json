import axios from 'axios';
import { Play, Star } from 'lucide-react';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const MovieModal = ({ movie, onClose, fetchMovies}) => {
    const navigate = useNavigate()
    
    
    const handleEdit = () => {
        navigate(`/edit-movie/${movie.id}`)
    }
    const handleDelete = async (id) => {
        const res = await axios.delete(`http://localhost:6001/movies/${id}`);
        fetchMovies()
        onClose()
        console.log(id);
    }
    return (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4">
            <div className="bg-gray-900 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div className="relative">
                    <img
                        src={movie.img_url}
                        alt={movie.title}
                        className="w-full h-64 object-cover rounded-t-lg"
                    />
                    <button onClick={onClose}
                        className="absolute top-4 right-4 bg-black bg-opacity-50 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-opacity-70">
                        ×
                    </button>
                </div>

                <div className="p-6">
                    <h2 className="text-white text-3xl font-bold mb-4">{movie.title}</h2>
                    <div className="flex items-center gap-6 text-gray-300 mb-4">
                        <span className="flex items-center gap-2">
                            <Star size={16} fill="gold" className="text-yellow-500" />
                            {movie.rating}
                        </span>
                        <span>{movie.r_date}</span>
                        <span>{movie.duration}</span>
                        <span className="bg-gray-700 px-2 py-1 rounded text-sm">{movie.genres}</span>
                    </div>

                    <p className="text-gray-300 text-lg leading-relaxed mb-6">{movie.description}</p>

                    <div className="flex justify-between items-center w-full">

                        <div className="flex gap-4">
                            <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded flex items-center gap-2 font-semibold transition-colors">
                                <Play size={20} fill="currentColor" />
                                Play Movie
                            </button>
                            <button className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded font-semibold transition-colors">
                                Add to List
                            </button>
                        </div>

                        <div className="flex gap-4 ml-auto">
                            <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded font-semibold transition-colors" onClick={handleEdit}>
                                Edit
                            </button>
                            <button onClick={() => handleDelete(movie.id)} className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded font-semibold transition-colors">
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MovieModal;
