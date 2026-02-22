import React, { useContext } from "react";
import { useLocation } from "react-router-dom";
import { AlbumContextAPI } from "../../context/AlbumContext";

const AlbumDetails = () => {
  let data = useLocation();
  let {
    state: { album },
  } = data;
  let {
    songs,
    setSongs,
    isPlaying,
    setIsPlaying,
    currentSongIndex,
    setCurrentSongIndex,
  } = useContext(AlbumContextAPI);
  let handleClick = (index) => {
    setSongs(album.songs);
    setCurrentSongIndex(index);
    if (currentSongIndex === index) {
      setIsPlaying(!isPlaying);
    } else {
      setIsPlaying(true);
    }
  };

  return (
    <section className="p-6">
      <article className="flex gap-8">
        <aside className="shrink-0">
          <img src={album.albumPoster} className="h-[400px] w-[400px]" alt="" />
        </aside>
        <aside className="py-4 ">
          <h2 className="font-semibold text-3xl">{album.albumTitle}</h2>
          <ul className="mt-4 flex flex-col gap-3 text-lg">
            <li className="flex">
              <span className="w-[160px]">Title</span>

              <span>{album.albumTitle}</span>
            </li>
            <li className="flex">
              <span className="w-[160px]">Number of Tracks</span>
              <span>{album.songs.length}</span>
            </li>
            <li className="flex">
              <span className="w-[160px]">Release Date</span>
              <span>{album.albumReleaseDate}</span>
            </li>
            <li className="flex">
              <span className="w-[160px]">Languages</span>
              <span>{album.albumLanguages}</span>
            </li>
            <li className="flex">
              <span className="w-[160px] shrink-0">Description</span>
              <span>{album.albumDescription}</span>
            </li>
          </ul>
        </aside>
      </article>
      <main className={`p-2 mt-4 bg-slate-900 rounded-lg ${currentSongIndex !== null && "mb-[120 px]"}`}>
        <h3 className="px-4 text-xl">Songs List</h3>
        <table className="mt-4 w-full text-left rounded-lg overflow">
          <thead className="bg-slate-700 uppercase w-full">
            <tr>
              <th className="px-4 py-2"></th>
              <th className="px-4 py-2">Track</th>
              <th className="px-4 py-2">Song name</th>
              <th className="px-4 py-2">Singers</th>
              <th className="px-4 py-2">Directors</th>
              <th className="px-4 py-2">Mood</th>

              <th className="px-4 py-2">Duration</th>
            </tr>
          </thead>
          <tbody className="w-full">
            {album.songs.map((song, index) => {
              return (
                <tr
                  className="border-y-2 border-slate-700 hover:border-slate-500 cursor-pointer"
                  onClick={() => handleClick(index)}
                >
                  <td className="py-2 text-center">{index + 1}</td>
                  <td className=" py-2">
                    <img
                      src={song.songThumbnailURL}
                      className="h-[50px] w-[50px] rounded-lg"
                      alt=""
                    />
                  </td>
                  <td className=" py-2 text-center">{song.songName}</td>
                  <td className=" py-2 text-center">{song.songSingers}</td>
                  <td className=" py-2 text-center">{song.songDirector}</td>
                  <td className=" py-2 text-center">{song.songMood}</td>

                  <td className="py-2 text-center">
                    {Math.floor(song.songDuration / 60)}:
                    {String(Math.floor(song.songDuration % 60)).padStart(
                      2,
                      "0"
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </main>
    </section>
  );
};

export default AlbumDetails;
