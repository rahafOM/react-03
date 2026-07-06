import React from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import { useState } from 'react'
import Post from './component/post/Post.jsx'
import Loader from './component/loader/Loader.jsx'
import Typo from './component/typo/Typo.jsx'

function App() {
  // State to hold the posts (re render)
  const [posts, setPosts] = useState([])
  // State to hold the loading state
  const [loading, setLoading] = useState(true)
  // State to hold any error messages
  const [error, setError] = useState(null)
  // Function to fetch posts from the API
  const getPosts = async () => {
    try {
      const response = await axios.get('https://jsonplaceholder.typicode.com/posts')
      setPosts(response.data)
    } 
    catch (error) {
      setError('Error fetching posts')
      console.error('Error fetching posts:', error)
    }
    // Set loading to false once posts are fetched or an error occurs
    finally {
      setLoading(false)
    }
  }
  // useEffect to call the getPosts function when the component mounts
  useEffect(() => {
    getPosts()
  }, [])

  // Set loading to false once posts are fetched
  if (loading) {
    return <Loader />
  }

  // If there is an error, display the error message
  if (error) {
    return <div>{error}</div>
  }

  return (
    <section>
      {/* <h2>Posts</h2> */}
     { /* Using the Typo component to display the heading */}
      <Typo variant={'h1'} text="Posts" />
      <Typo variant={'p'} text="Here are the latest posts:" />

      <div className="posts" >
        {posts.map((post) => (
          <Post post={post} />
        ))}
      </div>
    </section>
  )
}  
export default App