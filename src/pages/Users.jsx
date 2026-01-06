import React from 'react'
import { useEffect, useState } from 'react'
import axios from 'axios';


function Users() {
	const [data, setData] = useState([]);
	const [load, setLoad] = useState(true);

	const fatchData = async () => {
		const response = await axios.get('https://jsonplaceholder.typicode.com/users')
		console.log('response', response.data);
		setData(response.data.slice(0,5));
		setLoad(false)
	}


	useEffect(() => {
		fatchData();
	}, [])

	

	return (<>
		{load ? (
			<>
				<div className="bg-gray-200 text-4xl text-center flex justify-center h-150 items-center">
					loading....
				</div>

			</>
		) : (
           <div className='m-24 text-2xl '>
			{data && data.map(user => (
			
				<div key={user.id}>
					<p >{user.name} </p>
					<p>{user.phone}</p>
					<p>{user.id}</p>

				</div>


			 ))}
			</div>

		)

		}
	</>

	)


}

export default Users