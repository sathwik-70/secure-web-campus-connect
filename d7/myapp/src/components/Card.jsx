// 






import React, { useState } from 'react';
import '../App.css';

function Card({ image, description, initialLikes = 0 }) {
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(false);

  const handleLike = () => {
    setLikes(liked ? likes - 1 : likes + 1);
    setLiked(!liked);
  };

  return (
    <div className="card">
      <img src={image} alt="Post" className="card-image" />
      <p className="card-desc">{description}</p>
      <button type="button" className="like-btn" onClick={handleLike}>
        {liked ? '❤️' : '🤍'} {likes} Likes
      </button>
    </div>
  );
}

export default Card;
