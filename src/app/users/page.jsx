import React from 'react';

const UsersPage = async () => {
    const res = await fetch("http://localhost:8000/users")
    const users = await res.json();
    console.log(users)
    return (
        <div className='text-center m-6'>
            <h2>Users: {users.length}</h2>
            <div className='grid grid-cols-5 gap-2'>
                {
                  users.map(user => <div  key={user.id} className='border p-5'>
                   <h1 className='text-red-400 font-bold text-2xl'>{user.name}</h1>
                   <p className='text-sm text-gray-400'>{user.email}</p>
                  </div>)
                }
            </div>
        </div>
    );
};

export default UsersPage;