import { useDispatch, useSelector } from "react-redux";
import { RootState } from "app/store";
import { closeGallery } from "shared/model/uiSlice";
import s from "./GalleryModal.module.css";

export function GalleryModal() {
  const dispatch = useDispatch();
  const open = useSelector((s: RootState) => s.ui.galleryOpen);
  const urls = useSelector((s: RootState) => s.ui.galleryImageUrls);
  if (!open) return null;
  return (
    <div className={s.backdrop} onClick={() => dispatch(closeGallery())}>
      <div className={s.modal} onClick={(e) => e.stopPropagation()}>
        <div className={s.top}>
          <h3>Gallery</h3>
          <button className="btn" onClick={() => dispatch(closeGallery())}>
            Close
          </button>
        </div>
        <div className={s.grid}>
          {urls.map((u, i) => (
            <img key={i} src={u} alt={`img-${i}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
