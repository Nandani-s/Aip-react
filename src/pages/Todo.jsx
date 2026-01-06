import React from 'react'
import { useEffect, useState } from 'react'
import axios from 'axios';

function Todo() {
	
	const [todo, setTodo] = useState([]);
	const [load, setLoad] = useState(true);
	const fatchData = async () => {
		const response = await axios.get('https://jsonplaceholder.typicode.com/todos')
		console.log('response', response.data);
		setTodo(response.data.slice(0, 5));
	}

	useEffect(() => {
		fatchData();
	}, [])
	return (
		<>
			{/* {load ? (
				<>
					<div className="bg-gray-200 text-4xl text-center flex justify-center h-150 items-center">
						loading....
					</div>

				</>
			) : ( */}

				<div className='m-24 text-2xl'>
					{todo && todo.map(user => (

						<div key={user.id} className='mb-8 bg-blue-50'>
							<p>Id: {user.id}</p>
							<p >Title: {user.title} </p>

							<p>UserId: {user.userId}</p>
							<p>completed:   {user.completed ? ('true'):("false")}</p>

						</div>


					))}
				</div>
			{/* )

			} */}

		</>

	)
}

export default Todo