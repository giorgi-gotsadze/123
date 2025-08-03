import React, { useState } from 'react'
import './App.css'

const images = [
  'https://m.media-amazon.com/images/I/71vwx59yoVL._AC_SL1500_.jpg',
  'https://m.media-amazon.com/images/I/715yCTRZOnL._AC_SX679_.jpg',
  'https://m.media-amazon.com/images/I/71MwHqJq0PL._AC_SL1500_.jpg',
  'https://m.media-amazon.com/images/I/714O9aLqUiL._AC_SX679_.jpgmg4.jpg'
]

function App() {
  const [mainImage, setMainImage] = useState(images[0])

  return (
    <div className="container">
      <img src={mainImage} className="main-image" alt="Main Display" />
      <div className="thumbnail-container">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            className="thumbnail"
            alt={`Thumbnail ${index}`}
            onClick={() => setMainImage(img)}
          />
        ))}
      </div>
    </div>
  )
}

export default App
