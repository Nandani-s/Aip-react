import React from 'react'
import { useEffect, useState } from 'react'
import axios from 'axios';

function Photo() {

	const [photo, setPhoto] = useState([]);
	const fatchData = async () => {
		const response = await axios.get('https://jsonplaceholder.typicode.com/photos')
		console.log('response', response.data);
		setPhoto(response.data)
	}

	useEffect(() => {
		fatchData();
	}, [])
  return (
<><div className='m-24 text-2xl'>
			{photo && photo.map(user => (

				<div key={user.id}>
					<p>Id: {user.id}</p>
					<p>Album Id: {user.albumId}</p>
					<p >Title: {user.title} </p>
					<p>url:{user.url}</p>
					<p>thumbnailUrl:{user.thumbnailUrl}</p>

				</div>


			))}
		</div>

		</>
  )
}

export default Photo