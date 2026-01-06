import React from 'react'
import { useEffect, useState } from 'react'
import axios from 'axios';


function Comment() {
	const [load, setLoad] = useState(true);
	const [comments, setComments] = useState([]);
	const fatchData = async () => {
		const response = await axios.get('https://jsonplaceholder.typicode.com/comments')
		console.log('response', response.data);
		setComments(response.data)
	}

	useEffect(() => {
		fatchData();
	}, [])

	return (
		<>
		{load ? (
			<>
				<div className="bg-gray-200 text-4xl text-center flex justify-center h-150 items-center">
					loading....
				</div>

			</>
		) : (
	

		<div className='m-24 text-2xl'>
			{comments && comments.map(comment => (
				<div key={comment.id}>
					<p>Id: {comment.id}</p>
					<p >Name: {comment.name} </p>
					<p>Email: {comment.email}</p>
					<p>Body: {comment.body}</p>
				</div>
			))}
		</div>
		)
	}


			</>
	)
}

export default Comment