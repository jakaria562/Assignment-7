import React from 'react';

const FriendsDetailsPage = async({params}) => {
    const {id}=await params;
    const res =await fetch(`http://localhost:3000/friends/${id}`);
    const friend = await res .json();
    // console.log(friend)
    
    
    return (
        <div>
           <h1> Show farinds id:{id}</h1>
           <h1>{friend.name}</h1>
        </div>
    );
};

export default FriendsDetailsPage;