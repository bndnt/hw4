import { useEffect, useState } from "react";
import "./App.css";
import { RequestAllPHotos, RequestBySearchName } from "./services/api";
import ErrorMessage from "./components/ErrorMessage/ErrorMessage";
import ImageGallery from "./components/ImageGallery/ImageGallery";
import Loader from "./components/Loader/Loader";
import SearchBar from "./components/SearchBar/SearchBar";
import ImageModal from "./components/ImageModal/ImageModal";
import LoadMoreBtn from "./components/LoadMoreBtn/LoadMoreBtn";
import toast, { Toaster } from "react-hot-toast";

function App() {
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [photos, setPhotos] = useState(null);
  const [searchValue, setSearchValue] = useState(null);
  const [openModal, setOpenModal] = useState(false);
  const [currentPhoto, setCurrentPhoto] = useState({ url: "", alt: "" });
  const [page, setPage] = useState(1);
  const [totalPage, setTotslPage] = useState(1);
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
      try {
        setError(null); // сбрасываем старую ошибку
        setLoading(true);
        if (searchValue === null) return;
        const data = await RequestBySearchName(searchValue);
        if (totalPage < page) return;
        if (data.data.results.length === 0) {
          setError(true);
          console.log(`data.results.length ===0 :${data.data.results.length}`);
        } else {
          setPhotos((prev) =>
            page === 1 ? data.data.results : [...prev, ...data.data.results]
          );
          setTotslPage(data.data.total_pages);
        }
        // setPhotos(data.data.results);
        // console.log(data.data.results);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPhotosBySearchValue();
  }, [searchValue, page, totalPage]);
  const onSubmit = (searchTerm) => {
    setSearchValue(searchTerm);
  };
  const onOpenModal = () => {
    setOpenModal(true);
  };
  const onCloseModal = () => {
    setOpenModal(false);
  };
  useEffect(() => {
    if (openModal) {
      document.body.style.overflow = "hidden";
    } else document.body.style = "scroll";
  }, [openModal]);
  const notify = () => {
    toast.remove();
    toast.error("Type at least 1 symbol for search.");
  };
  const onLoadMore = () => {
    setPage(page + 1);
  };
  return (
    <div>
      {searchValue === "" && <Toaster position="top-left" />}
      <SearchBar notify={notify} onSubmit={onSubmit} />
      {loading && <Loader />}
      {error !== null && <ErrorMessage error={error} />}
      {Array.isArray(photos) && !error && (
        <ImageGallery
          photos={photos}
          setCurrentPhoto={setCurrentPhoto}
          onOpenModal={onOpenModal}
        />
      )}
      {Array.isArray(photos) && !error && (
        <LoadMoreBtn onLoadMore={onLoadMore} />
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
