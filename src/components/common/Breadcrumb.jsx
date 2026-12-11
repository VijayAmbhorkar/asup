import { Link } from 'react-router-dom';

export default function Breadcrumb({ items }) {
  return (
    <nav className="asup-breadcrumb" aria-label="Breadcrumb">
      {items.map((item, index) => (
        <span className="asup-breadcrumb__item" key={`${item.label}-${index}`}>
          {index > 0 && <span className="asup-breadcrumb__separator" aria-hidden="true">/</span>}
          {item.to ? (
            <Link to={item.to}>{item.label}</Link>
          ) : (
            <span aria-current={index === items.length - 1 ? 'page' : undefined}>{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
