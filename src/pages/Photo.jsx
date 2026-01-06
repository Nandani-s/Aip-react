import React from 'react'
import { useEffect, useState } from 'react'
import axios from 'axios';

function Photo() {
	// const [load, setLoad] = useState(true);

	const [photo, setPhoto] = useState([]);
	const fatchData = async () => {
		const response = await axios.get('https://jsonplaceholder.typicode.com/photos')
		console.log('response', response.data[0].thumbnailUrl);
		setPhoto(response.data.slice(0, 10));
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
				{photo && photo.map(user => (

					<div key={user.id}>
						<p>Id: {user.id}</p>
						<p>Album Id: {user.albumId}</p>
						<p >Title: {user.title} </p>
						<img src={`${user.thumbnailUrl}`} alt={`${user.thumbnailUrl}`} />


					</div>


				))}
			</div>
			 )
	} 

		</>
	)
}

export default Photo