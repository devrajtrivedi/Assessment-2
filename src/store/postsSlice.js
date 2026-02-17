import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  allPosts: [],
  deletedPostIds: [],
  currentPage: 1,
  isLoading: true,
};

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    setPosts: (state, action) => {
      state.allPosts = action.payload;
    },
    deletePost: (state, action) => {
      state.deletedPostIds.push(action.payload);
    },
    setCurrentPage: (state, action) => {
      state.currentPage = action.payload;
    },
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
  },
});

export const { setPosts, deletePost, setCurrentPage, setLoading } = postsSlice.actions;

export const selectActivePosts = (state) => {
  return state.posts.allPosts.filter(
    (post) => !state.posts.deletedPostIds.includes(post.id)
  );
};

export const selectCurrentPage = (state) => state.posts.currentPage;
export const selectIsLoading = (state) => state.posts.isLoading;

export default postsSlice.reducer;
