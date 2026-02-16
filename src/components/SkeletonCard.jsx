import './SkeletonCard.css';

export default function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <div className="skeleton-image skeleton"></div>
      <div className="skeleton-content">
        <div className="skeleton-category skeleton"></div>
        <div className="skeleton-title skeleton"></div>
        <div className="skeleton-rating skeleton"></div>
        <div className="skeleton-footer">
          <div className="skeleton-price skeleton"></div>
          <div className="skeleton-button skeleton"></div>
        </div>
      </div>
    </div>
  );
}
