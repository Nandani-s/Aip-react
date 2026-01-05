import React from 'react'
import { useEffect, useState } from 'react'
import axios from 'axios';

function Todo() {
	const [todo, setTodo] = useState([]);
	const fatchData = async () => {
		const response = await axios.get('https://jsonplaceholder.typicode.com/todos')
		console.log('response', response.data);
		setTodo(response.data)
	}

	useEffect(() => {
		fatchData();
	}, [])
  return (
	<><div className='m-24 text-2xl'>
			{todo && todo.map(user => (

				<div key={user.id}>
					<p>Id: {user.id}</p>
					<p >Title: {user.title} </p>

					<p>UserId: {user.userId}</p>
					<p>completed: {user.completed}</p>

				</div>


			))}
		</div>

		</>
	
  )
}

export default Todo