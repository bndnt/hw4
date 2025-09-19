import css from "./ImageCard.module.css";

const ImageCard = ({ url, alt, setCurrentPhoto, onOpenModal }) => {
  const handleOpenModal = () => {
    setCurrentPhoto({ url: url, alt: alt });
    onOpenModal();
    // console.log("Modal is open, id:", id);
  };
  return (
    <div className={css.imageContainer}>
      <img src={url} alt={alt} onClick={handleOpenModal} />
    </div>
  );
};

export default ImageCard;
