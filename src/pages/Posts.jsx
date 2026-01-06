import React, { use } from 'react'
import { useEffect, useState } from 'react'
import axios from 'axios';

function Posts() {
	const [load, setLoad] = useState(true);
	const [post, setPost] = useState([]);
	const fatchData = async () => {
		const response = await axios.get('https://jsonplaceholder.typicode.com/posts')
		console.log('response', response.data);
		setPost(response.data)
	}

	useEffect(() => {
		fatchData();
	}, [])
	return (
		<>{load ? (
			<>
				<div className="bg-gray-200 text-4xl text-center flex justify-center h-150 items-center">
					loading....
				</div>

			</>
		) : (




			<div className='m-24 text-2xl'>
				{post && post.map(user => (

					<div key={user.id}>
						<p>Id: {user.id}</p>
						<p >Title: {user.title} </p>
						<p>Body: {user.body}</p>

					</div>


				))}
			</div>
		)
		}

		</>
	)
}

export default Posts