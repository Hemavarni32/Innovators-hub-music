import React, { useContext } from "react";
import { AlbumContextAPI } from "../../context/AlbumContext";
import Spinner from "../../Helpers/Spinner";
import { NavLink } from "react-router-dom";

const Dashboard = () => {
  let { albums, isLoading } = useContext(AlbumContextAPI);
//   console.log(albums);

  return (
    <div className="p-8 w-[80%]">
      <h2 className="text-3xl font-semibold">Albums</h2>
      <section className="flex  gap-8 mt-4 overflow-x-auto scrollbar-hide">
        {albums.map((album) => {
          return (
            <NavLink
              to="/album-details"
              state={{ album }}
              key={album.albumId}
              className="bg-slate-700 h-[250px] w-[220px] rounded-lg flex flex-col items-center shrink-0"
            >
              <img
                src={album.albumPoster}
                alt=""
                className="h-[200px] w-[200px] rounded-lg mt-2 mb-1"
              />
              <h3 className="text-center font-semibold text-xl">
                {album.albumTitle}
              </h3>
            </NavLink>
          );
        })}
      </section>
      {isLoading && <Spinner />}
    </div>
  );
};

export default Dashboard;
