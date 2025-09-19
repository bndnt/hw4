import css from "./ImageModal.module.css";

const ImageModal = ({ url, alt }) => {
  return (
    <div className={css.backdrop}>
      <div className={css.modal}>
        <img src={url} alt={alt} />
      </div>
    </div>
  );
};

export default ImageModal;
