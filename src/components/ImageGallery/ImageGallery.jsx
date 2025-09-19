import ImageCard from "../ImageCard/ImageCard";
import css from "./ImageGallery.module.css";

const ImageGallery = ({ photos, setCurrentPhoto, onOpenModal }) => {
  return (
    <ul className={css.imagesFlex}>
      {photos.map((item) => {
        return (
          <li className={css.imageItem} key={item.id}>
            <ImageCard
              url={item.urls.small}
              alt={item.alt_description}
              onOpenModal={onOpenModal}
              setCurrentPhoto={setCurrentPhoto}
            />
          </li>
        );
      })}
    </ul>
  );
};

export default ImageGallery;

// 0: Object { id: "gQdPafWDSyk", slug: "macbook-pro-gQdPafWDSyk", created_at: "2018-02-05T08:36:38Z", … }

// alt_description: "MacBook Pro"

// alternative_slugs: Object { en: "macbook-pro-gQdPafWDSyk", es: "macbook-pro-gQdPafWDSyk", ja: "macbook-proの-gQdPafWDSyk", … }

// asset_type: "photo"
// blur_hash: "LcN1Ad%3tRR%~WaxaeWA~qIVV@xu"

// breadcrumbs: Array []

// color: "#f3f3f3"

// created_at: "2018-02-05T08:36:38Z"

// current_user_collections: Array []

// description: "Is so easy to set up a server using Synology Diskstation, it only takes a couple of mins to install the disks and all set to go."

// height: 3053

// id: "gQdPafWDSyk"

// liked_by_user: false

// likes: 163

// links: Object { self: "https://api.unsplash.com/photos/macbook-pro-gQdPafWDSyk", html: "https://unsplash.com/photos/macbook-pro-gQdPafWDSyk", download: "https://unsplash.com/photos/gQdPafWDSyk/download?ixid=M3w3OTYyNDd8MHwxfHNlYXJjaHwxfHxuYXN8ZW58MHx8fHwxNzU4MjQxNDUxfDA", … }

// promoted_at: null

// slug: "macbook-pro-gQdPafWDSyk"

// sponsorship: null

// topic_submissions: Object {  }

// updated_at: "2025-09-18T20:30:34Z"

// urls: Object { raw: "https://images.unsplash.com/photo-1517819655378-25fe37197692?ixid=M3w3OTYyNDd8MHwxfHNlYXJjaHwxfHxuYXN8ZW58MHx8fHwxNzU4MjQxNDUxfDA&ixlib=rb-4.1.0", full: "https://images.unsplash.com/photo-1517819655378-25fe37197692?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3OTYyNDd8MHwxfHNlYXJjaHwxfHxuYXN8ZW58MHx8fHwxNzU4MjQxNDUxfDA&ixlib=rb-4.1.0&q=85", regular: "https://images.unsplash.com/photo-1517819655378-25fe37197692?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTYyNDd8MHwxfHNlYXJjaHwxfHxuYXN8ZW58MHx8fHwxNzU4MjQxNDUxfDA&ixlib=rb-4.1.0&q=80&w=1080", … }

// user: Object { id: "q1QeCFocL80", updated_at: "2024-10-11T05:11:48Z", username: "alexcpl", … }

// width: 4592

// <prototype>: Object { … }

// 1: Object { id: "d53ZooI5TtM", slug: "gray-synology-machine-d53ZooI5TtM", created_at: "2019-12-28T13:15:45Z", … }
