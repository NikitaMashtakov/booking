import { Link } from 'react-router';
import { Property } from 'entities/property/model/types';
import styles from './PropertyCard.module.css';
import { useDispatch } from 'react-redux';
import { toggleLikeThunk } from 'entities/property/model/propertiesSlice';
import { openGallery } from 'shared/model/uiSlice';

type Props = { property: Property };

export function PropertyCard({ property }: Props) {
  const dispatch = useDispatch();
  const avg = property.reviewsAvgRating ?? 0;
  return (
    <article className={`card ${styles.card}`}>
      <div className={styles.media}>
        <img src={property.images?.[0]} alt={property.title} onClick={() => dispatch(openGallery(property.images))} />
        <div className="badge">{avg.toFixed(1)} • {property.reviewsCount ?? 0}</div>
      </div>
      <div className={styles.body}>
        <h3 className={styles.title}><Link to={`/listing/${property._id}`}>{property.title}</Link></h3>
        <div className={styles.meta}>{property.geo.city}, {property.geo.country}</div>
        <div className={styles.footer}>
          <div><strong>₽{property.price}</strong> / night</div>
          <button className="btn" onClick={() => dispatch(toggleLikeThunk({ id: property._id }) as any)}>
            {property.liked ? '♥ Liked' : '♡ Like'}
          </button>
        </div>
      </div>
    </article>
  );
}
