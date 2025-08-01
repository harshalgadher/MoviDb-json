const About = () => {
    const movies = [
        {
            title: 'Itaewon Class',
            image: 'https://image.tmdb.org/t/p/original/ruwAlQ76fR1nZb3oWQanDfVI3Rc.jpg',
        },
        {
            title: 'TITANIC',
            image: 'https://images-cdn.ubuy.co.in/633cae2eb5f1fa3ed74f58ac-titanic-movie-poster-leonardo-dicaprio.jpg',
        },
        {
            title: 'Lucifer',
            image: 'https://image.tmdb.org/t/p/original/ekZobS8isE6mA53RAiGDG93hBxL.jpg',
        },
        {
            title: 'Money Heist',
            image: 'https://mir-s3-cdn-cf.behance.net/projects/404/9a4859100650681.Y3JvcCw0MDUwLDMxNjcsMCwyMTc1.jpg',
        },
        {
            title: 'Raid 2',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKVjPx9l2qIdBjQHakYWZyjveBcp1tXjKtUg&s',
        },
    ];
    return (
        <div className="bg-black py-12">
            <div className="w-11/12 mx-auto">
                <h2 className="text-white text-2xl font-semibold mb-4">Emotional Revenge TV Shows</h2>
                <div className="flex justify-between overflow-x-auto scrollbar-hide">
                    {movies.map((movie, index) => (
                        <div key={index} className="min-w-[250px]">
                            <img src={movie.image} alt={movie.title} className="rounded-lg w-full h-[120px] object-cover " />
                            <p className="text-white mt-2 text-center text-sm">{movie.title}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default About;