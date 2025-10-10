import { Link } from "react-router-dom";

export default function Item({ product }) {
  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 shadow-sm">
        <img
          src={product.image}
          className="card-img-top"
          alt={product.name}
          style={{ objectFit: "cover", height: "200px" }}
        />
        <div className="card-body">
          <h5 className="card-title">{product.name}</h5>
          <p className="card-text text-muted">{product.description}</p>
          <p className="fw-bold">${product.price}</p>
          <Link className="btn btn-primary w-100" to={`/item/${product.id}`}>
            Ver detalle
          </Link>
          <img src={item.image || '/default-product.png'} alt={item.title} />
        </div>
      </div>
    </div>
  );
}