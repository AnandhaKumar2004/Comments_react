// src/components/CommentItem/index.js
import React from 'react'
import {formatDistanceToNow} from 'date-fns'
import './index.css'

const CommentItem = props => {
  const {details, toggleIsLiked, deleteComment} = props
  const {id, name, comment, isLiked, initialClassName, date} = details
  const postedTime = formatDistanceToNow(date)
  const initial = name[0].toUpperCase()
  const likeImageUrl = isLiked
    ? 'https://assets.ccbp.in/frontend/react-js/comments-app/liked-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/comments-app/like-img.png'

  return (
    <li className="comment-item">
      <div className="comment-container">
        <div className={initialClassName}>
          <p>{initial}</p>
        </div>
        <div>
          <div>
            <p>{name}</p>
            <p>{postedTime}</p>
          </div>
          <p>{comment}</p>
        </div>
        <div>
          <div>
            <img src={likeImageUrl} alt="Like" className="like-img" />
            <button onClick={() => toggleIsLiked(id)}>Like</button>
          </div>
          <div>
            <button data-testid="delete" onClick={() => deleteComment(id)}>
              <img
                src="https://assets.ccbp.in/frontend/react-js/comments-app/delete-img.png"
                alt="delete"
                className="delete-img"
              />
            </button>
          </div>
        </div>
      </div>
      <hr />
    </li>
  )
}

export default CommentItem
