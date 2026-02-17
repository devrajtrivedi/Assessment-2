import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setPosts, setLoading, selectIsLoading } from './store/postsSlice';
import { fetchPosts } from './services/api';
import CardGrid from './components/CardGrid';
import Pagination from './components/Pagination';
import Loading from './components/Loading';
import './styles/App.css';

function App() {
    const dispatch = useDispatch();
    const isLoading = useSelector(selectIsLoading);
    const [initialLoadComplete, setInitialLoadComplete] = useState(false);

    useEffect(() => {
        const loadPosts = async () => {
            try {
                const posts = await fetchPosts();
                dispatch(setPosts(posts));

                // Show loading screen for 5 seconds
                setTimeout(() => {
                    dispatch(setLoading(false));
                    setInitialLoadComplete(true);
                }, 5000);
            } catch (error) {
                console.error('Failed to fetch posts:', error);
                dispatch(setLoading(false));
                setInitialLoadComplete(true);
            }
        };

        loadPosts();
    }, [dispatch]);

    if (isLoading || !initialLoadComplete) {
        return <Loading />;
    }

    return (
        <div className="app">
            <div className="container">
                <CardGrid />
                <Pagination />
            </div>
        </div>
    );
}

export default App;
