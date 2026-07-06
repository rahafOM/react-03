import React from 'react'
import style from './post.module.css'

function Post({post}) {
  return (
    <div className={style.post}>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
    </div>
  )
}

export default Post
