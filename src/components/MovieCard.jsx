import { Calendar, Clock, Edit, Info, Play, Star, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MovieCard = ({ movie, onInfoClick }) => {
    return (
        <div className="group relative bg-gray-900 rounded-lg overflow-hidden hover:scale-105 transition-all duration-300 cursor-pointer">
            <div className="aspect-[12/12] relative">
                <img
                    src={movie.img_url}
                    alt={movie.title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex gap-3">
                        <button className="bg-white text-black px-4 py-2 rounded-full flex items-center gap-2 font-semibold hover:bg-gray-200 transition-colors">
                            <Play size={16} fill="currentColor" />
                            Play
                        </button>
                        <button
                            onClick={() => onInfoClick(movie)}
                            className="bg-gray-800 bg-opacity-80 text-white px-4 py-2 rounded-full flex items-center gap-2 hover:bg-gray-700 transition-colors"
                        >
                            <Info size={16} />
                            Info
                        </button>
                    </div>
                </div>
            </div>

            <div className="p-4">
                <h3 className="text-white font-bold text-lg mb-2 truncate">{movie.title}</h3>
                <div className="flex items-center gap-4 text-gray-400 text-sm mb-2">
                    <span className="flex items-center gap-1">
                        <Calendar size={14} />
                        {movie.year}
                    </span>
                    <span className="flex items-center gap-1">
                        <Clock size={14} />
                        {movie.duration}
                    </span>
                    <span className="flex items-center gap-1">
                        <Star size={14} fill="gold" className="text-yellow-500" />
                        {movie.rating}
                    </span>
                </div>
                <p className="text-gray-300 text-sm">{movie.genre}</p>
            </div>
        </div>
    );
};

export default MovieCard;
