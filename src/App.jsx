
import { useState, useEffect } from 'react';
import './App.css';
import { Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('darkMode') === 'true';
  });

  const [currentUser, setCurrentUser] = useState(() => {
    return JSON.parse(localStorage.getItem('currentUser')) || null;
  });

  const [localPosts, setLocalPosts] = useState(() => {
    return JSON.parse(localStorage.getItem('localPosts')) || [];
  });

  const [localComments, setLocalComments] = useState(() => {
    return JSON.parse(localStorage.getItem('localComments')) || [];
  });

  useEffect(() => {
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  function toggleDarkMode() {
    setDarkMode(!darkMode);
  }

  function register(username, email, password) {
    const users = JSON.parse(localStorage.getItem('users')) || [];

    const existingUser = users.find(
      user => user.email === email
    );

    if (existingUser) {
      return {
        success: false,
        message: "An account with this email already exists."
      };
    }

    const newUser = {
      id: Date.now(),
      username,
      email,
      password
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    setCurrentUser(newUser);
    localStorage.setItem('currentUser', JSON.stringify(newUser));

    return { success: true };
  }

  function login(email, password) {
    const users = JSON.parse(localStorage.getItem('users')) || [];

    const user = users.find(
      user => user.email === email && user.password === password
    );

    if (!user) {
      return {
        success: false,
        message: "Incorrect email or password."
      };
    }

    setCurrentUser(user);
    localStorage.setItem('currentUser', JSON.stringify(user));

    return { success: true };
  }

  function logout() {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
  }

  function addPost(title, body) {
    const newPost = {
      id: Date.now(),
      userId: currentUser.id,
      title,
      body,
      date: new Date().toISOString()
    };

    const updatedPosts = [newPost, ...localPosts];

    setLocalPosts(updatedPosts);
    localStorage.setItem('localPosts', JSON.stringify(updatedPosts));
  }

  function deletePost(postId) {
    const post = localPosts.find(post => post.id === postId);

    if (!post || post.userId !== currentUser?.id) {
      return;
    }

    const updatedPosts = localPosts.filter(
      post => post.id !== postId
    );

    setLocalPosts(updatedPosts);
    localStorage.setItem('localPosts', JSON.stringify(updatedPosts));

    const updatedComments = localComments.filter(
      comment => comment.postId !== postId
    );

    setLocalComments(updatedComments);
    localStorage.setItem('localComments', JSON.stringify(updatedComments));
  }

  function addComment(postId, body) {
    if (!currentUser) {
      return;
    }

    const newComment = {
      id: Date.now(),
      postId,
      userId: currentUser.id,
      name: currentUser.username,
      email: currentUser.email,
      body
    };

    const updatedComments = [...localComments, newComment];

    setLocalComments(updatedComments);
    localStorage.setItem('localComments', JSON.stringify(updatedComments));
  }

  function deleteComment(commentId) {
    const comment = localComments.find(
      comment => comment.id === commentId
    );

    if (!comment || comment.userId !== currentUser?.id) {
      return;
    }

    const updatedComments = localComments.filter(
      comment => comment.id !== commentId
    );

    setLocalComments(updatedComments);
    localStorage.setItem('localComments', JSON.stringify(updatedComments));
  }

  return (
    <div className={darkMode ? 'App dark-mode' : 'App light-mode'}>
      <Navbar
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
        currentUser={currentUser}
        logout={logout}
      />

      <main>
        <Outlet context={{
          currentUser,
          register,
          login,
          logout,
          localPosts,
          addPost,
          deletePost,
          localComments,
          addComment,
          deleteComment
        }} />
      </main>
    </div>
  );
}

export default App;
