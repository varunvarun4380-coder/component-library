
import "./Card.css";

function Card({
  title,
  description,
  image,
  children,
  footer,
}) {
  return (
    <div className="custom-card">
      {image && (
        <img
          src={image}
          alt={title}
          className="card-image"
        />
      )}

      <div className="card-content">
        <h2>{title}</h2>

        <p>{description}</p>

        {children && (
          <div className="card-extra">
            {children}
          </div>
        )}

        {footer && (
          <div className="card-footer">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

export default Card;
