import { useState, useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import PostCard from "../components/PostCard";
function Home(){
    const [posts, setPosts] = useState([]);
    const { localPosts } = useOutletContext();
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [registeredUsers] = useState(() => {
        return JSON.parse(localStorage.getItem('users')) || [];
    });
    useEffect(() => {
        const fetchData = async() => {
            const postsResponse = await fetch('https://jsonplaceholder.typicode.com/posts');
            const usersResponse = await fetch('https://jsonplaceholder.typicode.com/users');
            const postsData = await postsResponse.json();
            const usersData = await usersResponse.json();
            const sortedPosts = postsData.sort(
                (a, b) => b.id % 10 - a.id % 10
            );

            const datedPosts = sortedPosts.map((post, index) => ({
                ...post,
                date: new Date(2026, 10, 28 - index)
            }));
            setPosts(datedPosts);
            setUsers(usersData);
            setLoading(false);
        };
        fetchData();
      },[])
    if (loading){
        return <p>Loading...</p>;
    }
    const allPosts = [...localPosts, ...posts];
    const allUsers = [
        ...users,
        ...registeredUsers.map(user => ({
            ...user,
            name: user.username
        }))
    ];
       

    const displayedPosts = allPosts.filter(post =>
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.body.toLowerCase().includes(searchTerm.toLowerCase())
    );
        if (!searchTerm.trim()) {
            displayedPosts.splice(10);
        }
    return(
        <div className="home">
            <h1>{searchTerm.trim() ? `Searching for: "${searchTerm}"` : "Recent discussions"}</h1>
            <input type="text" placeholder="Search discussions..." value={searchTerm} onChange={event => setSearchTerm(event.target.value)} className="search-bar"/>
            <div className="posts-container">
                {displayedPosts.map(post => {
                    const user = allUsers.find(
                        user => user.id===post.userId
                    );
                    return (
                        <PostCard key={post.id} post={post} user={user}/>
                    );
                }
                )}
                {displayedPosts.length === 0 && (
                    <p>No discussions found.</p>
                )}
            </div>
        </div>
    );
}
export default Home;