import css from "./ImageModal.module.css";
import Modal from "react-modal";
Modal.setAppElement("#root");

const ImageModal = ({ url, alt, openModal, closeModal }) => {
  const customStyles = {
    content: {
      width: "content-fit",
      maxWidth: "80%",
      height: "auto",
      maxHeight: "90%",
      width: "fit-content",
      height: "100%",
      top: "50%",
      left: "50%",
      border: "none",
      right: "auto",
      bottom: "auto",
      marginRight: "-50%",
      transform: "translate(-50%, -50%)",
      display: "flex",
      justifyContent: "center",
      backgroundColor: "transparent",
    },
    overlay: {
      backgroundColor: "rgba(0, 0, 0, 0.5)",
    },
  };
  return (
    <Modal
      isOpen={openModal}
      onRequestClose={closeModal}
      style={customStyles}
      contentLabel="Modal"
    >
      <div>
        <img className={css.modalImg} src={url} alt={alt} />
      </div>
    </Modal>
  );
};

export default ImageModal;
