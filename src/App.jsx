import { useEffect, useState } from "react";
import "./App.css";
import { RequestAllPHotos, RequestBySearchName } from "./services/api";
import ErrorMessage from "./components/ErrorMessage/ErrorMessage";
import ImageGallery from "./components/ImageGallery/ImageGallery";
import Loader from "./components/Loader/Loader";
import SearchBar from "./components/SearchBar/SearchBar";
import ImageModal from "./components/ImageModal/ImageModal";

function App() {
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [photos, setPhotos] = useState(null);
  const [searchValue, setSearchValue] = useState(null);
  const [openModal, setOpenModal] = useState(false);
  const [currentPhoto, setCurrentPhoto] = useState({ url: "", alt: "" });
  useEffect(() => {
    const fetchAllPhotos = async () => {
      try {
        setLoading(true);
        const data = await RequestAllPHotos();
        setPhotos(data.data.results);
        // console.log(data.data.results);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAllPhotos();
  }, []);
  useEffect(() => {
    const fetchPhotosBySearchValue = async () => {
      if (searchValue === null) return;
      try {
        setLoading(true);
        const data = await RequestBySearchName(searchValue);
        setPhotos(data.data.results);
        // console.log(data.data.results);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPhotosBySearchValue();
  }, [searchValue]);
  const onSubmit = (searchTerm) => {
    setSearchValue(searchTerm);
  };
  const onOpenModal = () => {
    setOpenModal(true);
  };
  const onCloseModal = () => {
    setOpenModal(false);
  };
  return (
    <div>
      <SearchBar onSubmit={onSubmit} />
      {loading && <Loader />}
      {error !== null && <ErrorMessage error={error} />}
      {Array.isArray(photos) && (
        <ImageGallery
          photos={photos}
          setCurrentPhoto={setCurrentPhoto}
          onOpenModal={onOpenModal}
        />
      )}
      {openModal && (
        <ImageModal
          openModal={openModal}
          url={currentPhoto.url}
          alt={currentPhoto.alt}
          closeModal={onCloseModal}
        />
      )}
    </div>
  );
}

export default App;
