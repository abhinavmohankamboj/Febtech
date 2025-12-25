import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchData } from "../utils/fetchData";

function SearchResults() {
  const { query } = useParams();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query) return;
    const q = decodeURIComponent(query);
    const load = async () => {
      setLoading(true);
      try {
        const data = await fetchData(`search?query=${encodeURIComponent(q)}`);
        setResults(data?.data || data?.items || []);
      } catch (e) {
        console.error('Search error', e);
        setResults([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [query]);

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Search Results for "{decodeURIComponent(query || '')}"</h2>
      {loading && <div className="text-sm text-gray-600 dark:text-gray-300 mb-4">Loading...</div>}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {results.length === 0 && !loading && (
          <div className="text-sm text-gray-600 dark:text-gray-300">No results</div>
        )}

        {results.map((item, idx) => {
          const getVideoId = (it) => it?.id?.videoId || it?.videoId || it?.id || it?.video?.id || it?.video?.videoId || it?.video_id || null;
          const getThumb = (it) => it?.snippet?.thumbnails?.medium?.url || it?.thumbnails?.medium?.url || it?.thumbnail?.url || (Array.isArray(it?.thumbnails) && it.thumbnails[0]?.url) || null;
          const getTitle = (it) => it?.title || it?.snippet?.title || it?.video?.title || it?.name || 'Untitled';

          const videoId = getVideoId(item);
          const thumb = getThumb(item);
          const title = getTitle(item);

          return (
            <div key={videoId || idx} className="border rounded overflow-hidden dark:border-gray-700">
              {thumb ? (
                <img src={thumb} alt={title} className="w-full" />
              ) : videoId ? (
                <div className="w-full h-40 bg-black flex items-center justify-center">
                  <iframe
                    title={title}
                    src={`https://www.youtube.com/embed/${videoId}`}
                    className="w-full h-40"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div className="w-full h-40 bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-sm text-gray-600 dark:text-gray-300">No image</div>
              )}
              <h3 className="p-2 text-sm">{title}</h3>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default SearchResults;
