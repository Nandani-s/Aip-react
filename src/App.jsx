import { useEffect, useState } from 'react'
import axios from 'axios';
import {BrowserRouter, Routes, Route } from 'react-router-dom'
import Nav from './components/Nav.jsx';
import Users from './pages/users.jsx';
import Posts from './pages/Posts.jsx';
import Comments from './pages/Comment.jsx';
import Allbums from './pages/Allbums.jsx';
import Photo from './pages/Photo.jsx';
import Todo from './pages/Todo.jsx';
import Footer from './components/Footer.jsx';



function App() {
	

	return (
		<>
		
		<BrowserRouter>

		<Nav />
		<Routes>
		<Route path="/users" element={<Users />} />
		<Route path="/posts" element={<Posts />} />
		<Route path="/comments" element={<Comments />} />
		<Route path="/allbums" element={<Allbums />} />
		<Route path="/photo" element={<Photo />} />
		<Route path="/todo" element={<Todo />} />
		
		
		</Routes>
		<Footer />

		</BrowserRouter>	






		</>
	)
}

export default App
