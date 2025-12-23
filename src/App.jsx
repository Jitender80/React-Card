import React from 'react'
import Cards from './components/cards'
import Button from './components/Button';

const App = () => {
  const users = [
  {
    id: 1,
    banner:"https://i.pinimg.com/1200x/e3/05/cd/e305cd872e6bb094a8bf53b089cc317b.jpg",
    names: "Alexander Ross",
    role: "Motion Designer",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    badge: "Jitter Expert",
    rating: 4.9,
    earned: "$35k+",
    rate: "$45/hr"
  },
  {
    id: 2,
    banner:"https://i.pinimg.com/1200x/62/f3/63/62f36337fc7685eb80536d03b2fc6926.jpg",
    names: "Sophia Miller",
    role: "UI/UX Designer",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    badge: "Top Rated",
    rating: 4.8,
    earned: "$52k+",
    rate: "$55/hr"
  },
  {
    id: 3,
    banner:"https://i.pinimg.com/1200x/46/35/92/463592ac4c73e9ab1fd7bcd6444722cb.jpg",
    names: "Daniel Carter",
    role: "Frontend Developer",
    avatar: "https://randomuser.me/api/portraits/men/65.jpg",
    badge: "React Pro",
    rating: 4.7,
    earned: "$40k+",
    rate: "$50/hr"
  },
  {
    id: 4,
    banner:"https://i.pinimg.com/474x/60/38/f6/6038f67da314f9cbe8c05fa9b397d754.jpg",
    names: "Emily Johnson",
    role: "Product Designer",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    badge: "Design Guru",
    rating: 4.9,
    earned: "$60k+",
    rate: "$65/hr"
  },
  {
    id: 5,
    banner:"https://i.pinimg.com/736x/7f/63/36/7f63363c5accc0ae46a02d51f283781c.jpg",
    names: "Rahul Verma",
    role: "Motion Animator",
    avatar: "https://randomuser.me/api/portraits/men/41.jpg",
    badge: "After Effects",
    rating: 4.6,
    earned: "$28k+",
    rate: "$35/hr"
  },
  {
    id: 6,
    banner:"https://i.pinimg.com/736x/95/3f/1c/953f1cb90927149d16996defe92e9553.jpg",
    names: "Ava Brown",
    role: "Brand Designer",
    avatar: "https://randomuser.me/api/portraits/women/12.jpg",
    badge: "Brand Expert",
    rating: 4.8,
    earned: "$48k+",
    rate: "$50/hr"
  },
  {
    id: 7,
    banner:"https://i.pinimg.com/736x/e2/74/e0/e274e07b5a527b8ad19dc21103341055.jpg",
    names: "Chris Walker",
    role: "3D Artist",
    avatar: "https://randomuser.me/api/portraits/men/18.jpg",
    badge: "Blender Pro",
    rating: 4.7,
    earned: "$33k+",
    rate: "$40/hr"
  },
  {
    id: 8,
    banner:"https://i.pinimg.com/1200x/f3/0c/0c/f30c0c0e229c482555b7c201f4652d51.jpg",
    names: "Neha Sharma",
    role: "Visual Designer",
    avatar: "https://randomuser.me/api/portraits/women/25.jpg",
    badge: "Creative Pro",
    rating: 4.9,
    earned: "$57k+",
    rate: "$60/hr"
  },
  {
    id: 9,
    banner:"https://i.pinimg.com/736x/c5/20/86/c5208616039e8375e09ebb4188cf0a32.jpg",
    names: "Mark Evans",
    role: "Motion Illustrator",
    avatar: "https://randomuser.me/api/portraits/men/53.jpg",
    badge: "Illustration",
    rating: 4.6,
    earned: "$30k+",
    rate: "$38/hr"
  },
  {
    id: 10,
    banner:"https://i.pinimg.com/736x/16/40/d5/1640d54a0e2f36d060706dea5e4e0294.jpg",
    names: "Isabella Lopez",
    role: "Interaction Designer",
    avatar: "https://randomuser.me/api/portraits/women/36.jpg",
    badge: "UX Specialist",
    rating: 4.8,
    earned: "$46k+",
    rate: "$52/hr"
  }
  ];

  
  return (
  <div className="p-10 min-h-screen gap-4 bg-black flex flex-wrap">
    {users.map(function (elem) {
      return <Cards key={elem.id} banner={elem.banner}   profile={elem.avatar} user={elem.names}  info={elem.role} bag={elem.badge} rat={elem.rating} ern={elem.earned} rats={elem.rate}  />;
    })}
  </div>
);

}

export default App
