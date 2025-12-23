import React, { useEffect, useState } from "react";
import { fetchData } from "../../utils/fetchData";

function Home({ selectedCategory = "all" }) {
  const [items, setItems] = useState([]);
  const [exploreItems, setExploreItems] = useState([]);

  const filterByCategory = (arr) => {
    if (!arr) return [];
    if (selectedCategory === "all") return arr;
    return arr.filter((it) => it.category === selectedCategory);
  };

  useEffect(() => {
    const load = async () => {
      const query = selectedCategory === "all" ? "trending" : selectedCategory;

      // API CALL HERE
      const data = await fetchData(`search?query=${query}`);

      console.log("API Response:", data);

      setItems(data?.data || data?.items || []);
      setExploreItems(data?.data || []);
    };

    load();
  }, [selectedCategory]);

  return (
    <div className="space-y-10">
      <section>
        <h2 className="text-xl font-bold mb-4">Trending & Videos</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filterByCategory(items).length === 0 && (
            <div className="text-sm text-gray-600 dark:text-gray-300">
              No trending videos
            </div>
          )}

          {filterByCategory(items).map((item, idx) => {
            // Robust extraction of media fields from different API shapes
            const getVideoId = (it) => {
              return (
                it?.id?.videoId || it?.videoId || it?.id || it?.video?.id || it?.video?.videoId || it?.video_id || null
              );
            };

            const getThumb = (it) => {
              return (
                it?.thumbnail?.url ||
                it?.thumbnails?.medium?.url ||
                it?.thumbnails?.high?.url ||
                it?.thumbnails?.default?.url ||
                (Array.isArray(it?.thumbnails) && it.thumbnails[0]?.url) ||
                it?.snippet?.thumbnails?.high?.url ||
                it?.video?.thumbnails?.high?.url ||
                it?.bestThumbnail?.url ||
                null
              );
            };

            const getTitle = (it) => {
              return it?.title || it?.snippet?.title || it?.video?.title || it?.name || it?.text || "Untitled";
            };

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
                  <div className="w-full h-40 bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-sm text-gray-600 dark:text-gray-300">
                    No image
                  </div>
                )}
                <h3 className="p-2 text-sm">{title}</h3>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default Home;
