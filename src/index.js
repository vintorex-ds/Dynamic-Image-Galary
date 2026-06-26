import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

const images = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80',
    title: 'Mountain Sunrise',
    description: 'A calm sunrise over the peaks with warm golden light.'
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    title: 'Ocean Breeze',
    description: 'Soft waves and clear blue skies at the coast.'
  },
  {
    id: 3,
    url: 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=800&q=80',
    title: 'Forest Path',
    description: 'A peaceful trail winding through tall green trees.'
  }
];

function ImageCard({ image }) {
  return (
    <article className="image-card">
      <img src={image.url} alt={image.title} />
      <div className="image-card-content">
        <h2 className="image-card-title">{image.title}</h2>
        <p className="image-card-description">{image.description}</p>
      </div>
    </article>
  );
}

function App() {
  return (
    <main className="gallery-page">
      <h1>Dynamic Image Gallery</h1>
      <p>Explore a growing collection of beautiful images.</p>
      <section className="gallery-grid" aria-label="Image gallery">
        {images.map((image) => (
          <React.Fragment key={image.id}>
            <ImageCard image={image} />
          </React.Fragment>
        ))}
      </section>
    </main>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
