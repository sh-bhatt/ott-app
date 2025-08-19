//@ts-nocheck
'use client'

import Header from "@/app/(home)/components/header";
import Sidebar from "@/app/(home)/components/sidebar";
import Link from "next/link";
import { useEffect, useState } from "react";
import MovieCard from "../components/moviecard";

export default function Search({ searchParams }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const urlQuery = urlParams.get('q');
      console.log('Query from URL:', urlQuery);
      setQuery(urlQuery || '');
    }
  }, []);
  
  useEffect(() => {
    if (!query || query.trim() === '') {
      console.log('No query to search');
      return;
    }
    
    console.log('Searching for:', query);
    
    const fetchData = async () => {
      try {
        const url = `https://www.omdbapi.com/?apikey=a8e22860&s=${query.trim()}`;
        console.log('API URL:', url);
        
        const res = await fetch(url);
        const data = await res.json();
        
        console.log('API Response:', data);
        
        setResults(data.Search || []);
      } catch (error) {
        console.error('Error:', error);
        setResults([]);
      }
    };
    
    fetchData();
  }, [query]);

  return (
    <div className="flex bg-black min-h-screen text-white">
      <Sidebar />
      
      <div className="p-4 sm:p-6 pl-4 sm:pl-24 w-full">
        <h2 className="text-lg sm:text-xl font-bold mb-4">
          Search results for: <span className="text-[#8b5e3c]">{query || 'Loading...'}</span>
        </h2>
        
        {results.length > 0 ? (
          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-6">
            {results.map((item) => (
              <MovieCard key={item.imdbID} movie={item} />
            ))}
          </div>
        ) : (
          <p className="text-sm sm:text-base">
            {query ? `No results found for "${query}"` : 'Loading search...'}
          </p>
        )}
      </div>
    </div>
  );
}