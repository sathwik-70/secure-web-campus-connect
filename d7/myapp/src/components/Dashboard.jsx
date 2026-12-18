import React from 'react';
import Card from './Card'



const posts = [
  {
    id: 1,
    image: 'https://picsum.photos/seed/picsum/200/300',
    description: 'Hackathon registrations are now open for all branches!',
    likes: 24,
  },
  {
    id: 2,
    image: 'https://picsum.photos/seed/picsum/200/300',
    description: 'New study pods added to the main campus library.',
    likes: 42,
  },
  {
    id: 3,
    image: 'https://picsum.photos/seed/picsum/200/300',
    description: 'Annual cultural fest auditions start this Friday.',
    likes: 18,
  },
  {
    id: 4,
    image: 'https://pizcsum.photos/seed/picsum/200/300',
    description: 'Guest lecture on AI & Cloud Computing tomorrow at 10 AM.',
    likes: 35,
  },
];





function Dashboard({ email, password }) {
   const user = JSON.parse(localStorage.getItem('user'));
  return (
    <main style={{ color: '#222222', textAlign: 'center' }}>
      <h2>This is user dashboard</h2>
      <p>Welcome,{user.name}</p>
      <p> email:{user.email}</p>
      <p>password: {password}</p>
      <div className='cardorder'>
        {posts.map((post) => (
          <Card
            key={post.id}
            image={post.image}
            description={post.description}
            initialLikes={post.likes}
          />
        ))}
      </div>
    </main>
  );

  
}

export default Dashboard;
