import React from 'react'
import { Link } from 'react-router-dom';

import users from '../pages/users.jsx';
import Posts from '../pages/Posts.jsx';
import Comments from '../pages/Comment.jsx';
import Allbums from '../pages/Allbums.jsx';
import Photo from '../pages/Photo.jsx';
import Todo from '../pages/Todo.jsx';






function Nav() {
  return (
	<div className='px-24 py-12 h-30 bg-sky-200 gap-12 flex justify-center '>
		<Link to="/users">Users</Link>&nbsp;
		<Link to="/posts">Posts</Link>&nbsp;
		<Link to="/comments">Comments</Link>&nbsp;
		<Link to="/allbums">Allbums</Link>&nbsp;
		<Link to="/photo">Photo</Link>&nbsp;
		<Link to="/todo">Todo</Link>&nbsp;
		
	</div>
  )
}

export default Nav