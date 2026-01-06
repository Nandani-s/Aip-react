import React from 'react'
import { useEffect, useState } from 'react'
import axios from 'axios';

function Allbums() {
	const [load, setLoad] = useState(true);
		const [allbum, setAllbum] = useState([]);
	const fatchData = async () => {
		const response = await axios.get('https://jsonplaceholder.typicode.com/albums')
		console.log('response', response.data);
		setAllbum(response.data)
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
			{allbum && allbum.map(user => (

				<div key={user.id}>
					<p>Id: {user.id}</p>
					<p >Title: {user.title} </p>
					<p>User id: {user.userId}</p>

				</div>


			))}
		</div>
		)
	}

		</>
  )
}

export default Allbums