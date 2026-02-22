import React, { useState } from "react";
import toast from "react-hot-toast";
import Spinner from "../../Helpers/Spinner";
import { Form } from "react-router-dom";
import { __DB } from "../../Backend/FirebaseConfig";
import { doc, setDoc } from "firebase/firestore";

const AddAlblum = () => {
  let [isLoading, setisLoading] = useState(false);
  let [album, setAlbum] = useState({
    albumTitle: "",
    albumPoster: "",
    albumReleaseDate: "",
    albumLanguages: "",
    albumDescription: "",
  });
  let {
    albumTitle,
    albumPoster,
    albumReleaseDate,
    albumLanguages,
    albumDescription,
  } = album;

  let handleAlbumChange = (e) => {
    let value = e.target.value;
    let key = e.target.name;
    setAlbum({ ...album, [key]: value });
  };
  let handleAlbumPoseterChange = (e) => {
    let file = e.target.files[0];
    setAlbum({ ...album, albumPoster: file });
  };
  let initialSongData = {
    songName: "",
    songFile: null,
    songThumbnail: null,
    songSingers: "",
    songMood: "",
    songDirector: "",
  };
  let [songs, setSongs] = useState([initialSongData]);
  let addSongs = () => {
    setSongs([...songs, { ...initialSongData }]);
  };
  let removeSongs = (ind) => {
    let newSongs = songs.filter((value, index) => index !== ind);
    setSongs(newSongs);
  };
  let handleSongChange = (e, index) => {
    let value = e.target.value;
    let key = e.target.name;
    let copy = [...songs];
    copy[index][key] = value;
    setSongs(copy);
  };
  let handleFileChange = (e, index) => {
    let file = e.target.files[0];
    let key = e.target.name;
    let copy = [...songs];
    copy[index][key] = file;
    setSongs(copy);
  };
  let handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setisLoading(true);
      let albumPosterData = new FormData();
      albumPosterData.append("file", albumPoster);
      albumPosterData.append("upload_preset", "Innovators hub music");
      let response = await fetch(
        "https://api.cloudinary.com/v1_1/dfkemypki/image/upload",
        {
          method: "POST",
          body: albumPosterData,
        }
      );
      let posterResult = await response.json();
      let albumId = posterResult.asset_id;
      let albumPosterURL = posterResult.url;
      let albumData = {
        albumId: albumId,
        albumTitle: albumTitle,
        albumPoster: albumPosterURL,
        albumReleaseDate: albumReleaseDate,
        albumLanguages: albumLanguages,
        albumDescription: albumDescription,
      };
      console.log(albumData);
      console.log(songs);
      let songData = [];
      await Promise.all(
        songs.map(async (value, index) => {
          console.log(value);

          let songThumbnailData = new FormData();
          songThumbnailData.append("file", value.songThumbnail);
          songThumbnailData.append("upload_preset", "Innovators hub music");

          let songThumbnailResponse = await fetch(
            "https://api.cloudinary.com/v1_1/dfkemypki/image/upload",
            {
              method: "POST",
              body: songThumbnailData,
            }
          );
          let songThumbnailResult = await songThumbnailResponse.json();
          let songThumbnailURL = songThumbnailResult.url;

          let songFileData = new FormData();
          songFileData.append("file", value.songFile);
          songFileData.append("upload_preset", "Innovators hub music");
          let songFileResponse = await fetch(
            "https://api.cloudinary.com/v1_1/dfkemypki/upload",
            {
              method: "POST",
              body: songFileData,
            }
          );
          let songFileResult = await songFileResponse.json();
          console.log(songFileResult);

          let songFileURL = songFileResult.url;
          let songFileFormat = songFileResult.format;
          let songFileBytes = songFileResult.bytes;
          let songFileId = songFileResult.asset_id;
          let songFileDuration = songFileResult.duration;

          let songPayload = {
            songId: songFileId,
            songName: value.songName,
            songURL: songFileURL,
            songThumbnailURL: songThumbnailURL,
            songFormat: songFileFormat,
            songBytes: songFileBytes,
            songDuration: songFileDuration,
            songSingers: value.songSingers,
            songMood: value.songMood,
            songDirector: value.songDirector,
          };
          songData.push(songPayload);
        })
      );

      let payload = { ...albumData, songs: songData };
      console.log(payload);
      let album_collection = doc(__DB, "album_collection", albumData.albumId);
      await setDoc(album_collection, payload);
    } catch (error) {
      console.log(error);
    } finally {
      setisLoading(false);
    }
  };
  return (
    <section className="h-[100%] w-[100%]  flex p-6 justify-center">
      <article className=" min-h-[800px] w-[75%] bg-slate-900 rounded-xl p-4">
        <h2 className="text-center text-2xl">Add Album</h2>
        <form className="mt-3" onSubmit={handleSubmit}>
          <h3 className="text-xl">Album Details</h3>
          <article className="mt-3 flex flex-wrap gap-3">
            <div className="flex flex-col gap-2 w-[48%]">
              <label htmlFor="albumTitle" className="block text-[18px]">
                Album title
              </label>
              <input
                type="text"
                id="albumTitle"
                placeholder="Enter album details"
                className="px-4 py-2 outline-none rounded-lg bg-white text-black"
                name="albumTitle"
                onChange={handleAlbumChange}
                value={albumTitle}
              />
            </div>

            <div className="flex flex-col gap-2 w-[48%]">
              <label htmlFor="albumPoster" className="block text-[18px]">
                Album Poster
              </label>
              <input
                type="file"
                id="albumPoster"
                className="px-4 py-2 outline-none rounded-lg bg-white text-black file:px-4  file:bg-slate-700 file:text-white file:rounded-sm"
                name="albumPoster"
                onChange={handleAlbumPoseterChange}
              />
            </div>
            <div className="flex flex-col gap-2 w-[48%]">
              <label htmlFor="albumReleaseDate" className="block text-[18px]">
                Album title
              </label>
              <input
                type="date"
                id="albumReleaseDate"
                className="px-4 py-2 outline-none rounded-lg bg-white text-black"
                value={albumReleaseDate}
                name="albumReleaseDate"
                onChange={handleAlbumChange}
              />
            </div>
            <div className="flex flex-col gap-2 w-[48%]">
              <label htmlFor="albumLanguages" className="block text-[18px]">
                Languages
              </label>
              <input
                type="text"
                id="albumLanguages"
                placeholder="Enter languages"
                className="px-4 py-2 outline-none rounded-lg bg-white text-black"
                value={albumLanguages}
                name="albumLanguages"
                onChange={handleAlbumChange}
              />
            </div>
            <div className="flex flex-col gap-2 w-[98%]">
              <label htmlFor="albumDescription" className="block text-[18px]">
                Album Description
              </label>
              <textarea
                type="tel"
                id="albumDescription"
                placeholder="Enter album description"
                className="px-4 py-2 outline-none rounded-lg bg-white text-black"
                value={albumDescription}
                name="albumDescription"
                onChange={handleAlbumChange}
              />
            </div>
          </article>
          <h3 className="mt-3 text-xl">Song details</h3>
          <article className="mt-3 flex flex-col gap-4">
            {songs.map((value, index) => {
              return (
                <section className="bg-slate-700 p-4 rounded-lg " key={index}>
                  <h4 className="text-center text-lg">
                    Song {index + 1}
                    <main className="flex flex-wrap gap-3">
                      <div className="flex flex-col gap-2 w-[32%]">
                        <label htmlFor="songName" className="block text-[18px]">
                          Song Name
                        </label>
                        <input
                          type="text"
                          id="songName"
                          placeholder="Enter song name"
                          className="px-4 py-2 outline-none rounded-lg bg-white text-black"
                          name="songName"
                          onChange={(e) => handleSongChange(e, index)}
                          value={value.songName}
                        />
                      </div>
                      <div className="flex flex-col gap-2 w-[32%]">
                        <label htmlFor="songFile" className="block text-[18px]">
                          Song File
                        </label>
                        <input
                          type="file"
                          id="songFile"
                          className="px-4 py-2 outline-none rounded-lg bg-white text-black file:px-4  file:bg-slate-700 file:text-white file:rounded-sm"
                          name="songFile"
                          onChange={(e) => handleFileChange(e, index)}
                        />
                      </div>
                      <div className="flex flex-col gap-2 w-[32%]">
                        <label
                          htmlFor="songThumbnail"
                          className="block text-[18px]"
                        >
                          Song Thumbnail
                        </label>
                        <input
                          type="file"
                          id="songThumbnail"
                          className="px-4 py-2 outline-none rounded-lg bg-white text-black file:px-4  file:bg-slate-700 file:text-white file:rounded-sm"
                          name="songThumbnail"
                          onChange={(e) => handleFileChange(e, index)}
                        />
                      </div>
                      <div className="flex flex-col gap-2 w-[32%]">
                        <label htmlFor="singers" className="block text-[18px]">
                          Singers
                        </label>
                        <input
                          type="text"
                          id="singers"
                          placeholder="Enter singer name"
                          className="px-4 py-2 outline-none rounded-lg bg-white text-black"
                          name="songSingers"
                          value={value.songSingers}
                          onChange={(e) => handleSongChange(e, index)}
                        />
                      </div>
                      <div className="flex flex-col gap-2 w-[32%]">
                        <label htmlFor="songMood" className="block text-[18px]">
                          Song Mood
                        </label>
                        <input
                          type="text"
                          id="albumTitle"
                          placeholder="Enter mood"
                          className="px-4 py-2 outline-none rounded-lg bg-white text-black"
                          name="songMood"
                          value={value.songMood}
                          onChange={(e) => handleSongChange(e, index)}
                        />
                      </div>
                      <div className="flex flex-col gap-2 w-[32%]">
                        <label
                          htmlFor="song
                          Director"
                          className="block text-[18px]"
                        >
                          Director
                        </label>
                        <input
                          type="text"
                          id="songDirector"
                          placeholder="Enter director"
                          className="px-4 py-2 outline-none rounded-lg bg-white text-black"
                          name="songDirector"
                          value={value.songDirector}
                          onChange={(e) => handleSongChange(e, index)}
                        />
                      </div>
                      <div className="flex justify-between w-[100%]">
                        <div>
                          {songs.length - 1 === index && (
                            <input
                              type="button"
                              value="Add Song"
                              className="py-2 px-4 bg-green-600 rounded-lg cursor-pointer"
                              onClick={addSongs}
                            />
                          )}
                        </div>
                        <div>
                          {songs.length > 1 && (
                            <input
                              type="button"
                              value="Remove Song"
                              className="py-2 px-4 bg-red-600 rounded-lg cursor-pointer"
                              onClick={() => removeSongs(index)}
                            />
                          )}
                        </div>
                      </div>
                    </main>
                  </h4>
                </section>
              );
            })}
          </article>
          <button className="w-[98%] py-2 cursor-pointer bg-blue-600 rounded-lg mt-3">
            Upload Album
          </button>
        </form>
      </article>

      {isLoading && <Spinner />}
    </section>
  );
};

export default AddAlblum;
