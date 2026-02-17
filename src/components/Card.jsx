import React from 'react';
import { useDispatch } from 'react-redux';
import { deletePost } from '../store/postsSlice';
import '../styles/App.css';

const Card = ({ post }) => {
    const dispatch = useDispatch();

    const handleDelete = () => {
        dispatch(deletePost(post.id));
    };

    // Truncate title and body for display
    const truncateText = (text, maxLength) => {
        if (text.length <= maxLength) return text;
        return text.substring(0, maxLength) + '...';
    };

    return (
        <div className="card">
            <button className="delete-btn" onClick={handleDelete}>
                ✕
            </button>
            <h3 className="card-title">{truncateText(post.title, 50)}</h3>
            <p className="card-body">{truncateText(post.body, 80)}</p>
            <p className="card-date">Mon, 21 Dec 2020 14:57 GMT</p>
            <div className="card-image">
                <div className="placeholder-image">
                    <img src="https://picsum.photos/300/200?random=${id}" alt="" />
                </div>
            </div>
        </div>
    );
};

export default Card;
