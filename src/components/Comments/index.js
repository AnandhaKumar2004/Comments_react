// src/components/Comments/index.js
import React, {Component} from 'react'
import {v4 as uuidv4} from 'uuid' // ✅ Fixed UUID import
import CommentItem from '../CommentItem'
import './index.css'

const initialContainerBackgroundClassNames = [
  'amber',
  'blue',
  'orange',
  'emerald',
  'teal',
  'red',
  'light-blue',
]

class Comments extends Component {
  state = {
    nameInput: '',
    commentInput: '',
    commentsList: [],
  }

  toggleIsLiked = id => {
    this.setState(prevState => ({
      commentsList: prevState.commentsList.map(comment =>
        comment.id === id ? {...comment, isLiked: !comment.isLiked} : comment,
      ),
    }))
  }

  deleteComment = id => {
    this.setState(prevState => ({
      commentsList: prevState.commentsList.filter(comment => comment.id !== id),
    }))
  }

  onAddComment = event => {
    event.preventDefault()
    const {nameInput, commentInput} = this.state

    // ✅ Prevent empty comments
    if (nameInput.trim() === '' || commentInput.trim() === '') {
      return
    }

    const initialClassName =
      initialContainerBackgroundClassNames[
        Math.floor(Math.random() * initialContainerBackgroundClassNames.length)
      ]

    const newComment = {
      id: uuidv4(), // ✅ fixed
      name: nameInput,
      comment: commentInput,
      date: new Date(),
      isLiked: false,
      initialClassName,
    }

    this.setState(prevState => ({
      commentsList: [...prevState.commentsList, newComment],
      nameInput: '',
      commentInput: '',
    }))
  }

  onNameChange = event => {
    this.setState({nameInput: event.target.value})
  }

  onCommentChange = event => {
    this.setState({commentInput: event.target.value})
  }

  renderCommentsList = () => {
    const {commentsList} = this.state
    return commentsList.map(each => (
      <CommentItem
        key={each.id}
        details={each}
        toggleIsLiked={this.toggleIsLiked}
        deleteComment={this.deleteComment}
      />
    ))
  }

  render() {
    const {nameInput, commentInput, commentsList} = this.state

    return (
      <div className="bg-container">
        <div className="container">
          <div className="input-container">
            <h1 className="header">Comments</h1>
            <p>Say something about 4.0 Technologies</p>
            <form onSubmit={this.onAddComment}>
              <input
                onChange={this.onNameChange}
                placeholder="Your Name"
                type="text"
                value={nameInput}
                aria-label="Your Name"
              />
              <br />
              <textarea
                className="comment"
                placeholder="Your Comment"
                rows="4"
                cols="50"
                onChange={this.onCommentChange}
                value={commentInput}
                aria-label="Your Comment"
              />
              <button className="add-comment" type="submit">
                Add Comment
              </button>
            </form>
          </div>
          <div className="img-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/comments-app/comments-img.png"
              alt="comments"
            />
          </div>
        </div>
        <hr />
        <p>
          <span>{commentsList.length}</span> Comments
        </p>
        <ul className="comments-list">{this.renderCommentsList()}</ul>
      </div>
    )
  }
}

export default Comments
