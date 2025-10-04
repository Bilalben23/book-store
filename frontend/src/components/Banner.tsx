import { Search } from 'lucide-react';
import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { words } from '@/constants/dummydata';
import img from "@/assets/banner1.png";


export default function Banner() {
    const [searchQuery, setSearchQuery] = useState<string>("");
    const [currentWord, setCurrentWord] = useState<number>(0);
    const navigate = useNavigate();


    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentWord(prev => (prev + 1) % words.length)
        }, 2000);

        return () => clearInterval(interval);
    }, [])


    const handleSearch = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/books?search=${encodeURIComponent(searchQuery.trim())}`)
        }
    }

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setSearchQuery(e.target.value.trim());
    }


    return (
        <div className='min-h-screen flex items-center justify-center px-4 pt-20 md:pt-29 pb-12 relative bg-gradient-to-br from-[#43C6AC]/90 to-[#2B5876]/90'>
            <div className='backdrop-blur-2xl bg-white/95 rounded-xl md:rounded-[2rem] shadow-lg md:shadow-2xl max-w-7xl w-full mx-4 p-6 md:p-8 lg:p-12 relative overflow-hidden'>

                <div className='absolute inset-0 opacity-10 pointer-events-none' >
                    <div className='absolute -top-10 -right-10 md:-top-20 md:-right-20 size-48 md:size-96 bg-[#F8FFAE]/10 rounded-full blur-xl md:blur-3xl' />
                    <div className='absolute -bottom-20 -left-20 md:-bottom-40 md:-left-40 size-40 md:size-80 bg-[#43C6AC] rounded-full blur-xl md:blur-3xl' />
                </div>

                <div className='grid lg:grid-cols-2 gap-8 md:gap-12 items-center'>
                    {/* TEXT SECTION */}
                    <div className='space-y-4 md:space-y-6'>
                        <div className='space-y-4 md:space-y-6'>
                            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-12">
                                <span className='text-transparent bg-clip-text bg-gradient-to-r from-[#285876] to-[#43C6AC]'>Mindful</span>
                                <br />
                                <span className='text-2xl absolute sm:text-3xl font-medium text-transparent bg-clip-text bg-gradient-to-r from-[#2B5876] to-[#43C6AC] transition-all duration-500'>
                                    Reading Experience
                                </span>
                            </h1>
                            <p className='text-gray-700 text-base md:text-lg lg:text-xl leading-relaxed max-w-2xl'>
                                Curated knowledge journeys that challenge perceptions abd inspire growth.
                                Discover transformative content crafted for the modern intellect.
                            </p>
                        </div>

                        {/* SEARCH FUNCTION */}
                        <form onSubmit={handleSearch} className='space-y-6 md:space-y-8'>
                            <div className='flex gap-4 flex-col sm:flex-row'>
                                <div className='flex-1 relative group'>
                                    <div className='absolute inset-0 bg-white/90 rounded-lg md:rounded-xl shadow-sm' />

                                    <div className='relative flex items-center'>
                                        <Search className="ml-4 md:ml-5 size-5 md:size-6 text-gray-600 group-focus-within:text-[#285876]" />
                                        <input
                                            type="text"
                                            value={searchQuery}
                                            onChange={handleChange}
                                            placeholder='Search Author, titles, or concept...'
                                            className='w-full pl-12 md:pl-14 pr-4 md:pr-6 py-3 md:py-4 bg-transparent border-0 focus:ring-0 text-gray-800 placeholder-gray-400 text-base outline-0 md:text-lg font-medium'
                                        />
                                    </div>
                                </div>

                                <button type="submit" className='px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-[#2B5876] to-[#43C6AC] text-white rounded-lg md:rounded-xl font-medium hover:shadow-lg transition-all duration-300 shadow-md flex items-center gap-2 justify-center hover:-translate-y-0.5 text-sm md:text-base cursor-pointer'>
                                    <Search className='size-4 md:size-5' />
                                    <span className='sr-only'>Search</span>
                                </button>
                            </div>
                        </form>

                        {/* STATS */}
                        <div className='flex flex-wrap gap-4 md:gap-6 pt-4 md:pt-6'>
                            {[
                                { number: "50K+", label: "Titles" },
                                { number: "1.2M", label: "Readers" },
                                { number: "240+", label: "Topics" }
                            ].map(stat => (
                                <div key={stat.label} className="pr-4 md:pr-6 border-r last:border-0 border-gray-200">
                                    <div className='text-xl md:text-2xl font-bold text-[#2B5876]'>{stat.number}</div>
                                    <div className='text-gray-600 text-xs md:text-sm'>{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* IMAGES */}
                    <div className='relative group flex justify-center mt-8 lg:mt-0'>
                        <div className='relative w-full max-w-md lg:max-w-lg aspect-square bg-gradient-to-br from-white/20 to-[#F8FFAE]/10 rounded-xl md:rounded-2xl overflow-hidden'>
                            <img
                                src={img}
                                alt="Image Banner" className="w-full h-full object-contain object-center transform group-hover:scale-[1.02] transition-transform duration-500"
                            />
                            <div className='absolute inset-0 mix-blend-overlay bg-gradient-to-t from-[#2B5876]/10 to-transparent' />
                        </div>
                    </div>
                </div>


                {/* FOOTER */}
                <div className='mt-8 md:mt-12 border-t border-gray-100 pt-4 md:pt-6'>
                    <div className='text-center text-xs md:text-sm text-gray-400 font-medium tracking-wide'>
                        Curated Collections • Award-Wining Authors • Critical Analysis • Cultural Perspective
                    </div>
                </div>

            </div>
        </div>
    )
}
