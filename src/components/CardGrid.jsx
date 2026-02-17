import React from 'react';
import { useSelector } from 'react-redux';
import { selectActivePosts, selectCurrentPage } from '../store/postsSlice';
import Card from './Card';
import '../styles/App.css';

const CARDS_PER_PAGE = 6;

const CardGrid = () => {
    const activePosts = useSelector(selectActivePosts);
    const currentPage = useSelector(selectCurrentPage);

    // Calculate which posts to display on the current page
    const startIndex = (currentPage - 1) * CARDS_PER_PAGE;
    const endIndex = startIndex + CARDS_PER_PAGE;
    const currentPosts = activePosts.slice(startIndex, endIndex);

    return (
        <div className="card-grid">
            {currentPosts.map((post) => (
                <Card key={post.id} post={post} />
            ))}
        </div>
    );
};

export default CardGrid;
