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
    image: 'https://picsum.photos/seed/picsum/200/300',
    description: 'Guest lecture on AI & Cloud Computing tomorrow at 10 AM.',
    likes: 35,
  },
];





function Dashboard({ email, password }) {
  return (
    <main style={{ color: '#222222', textAlign: 'center' }}>
      <h2>This is user dashboard</h2>
      <p>Welcome, {email}!</p>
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
