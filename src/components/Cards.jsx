import React from "react";
import UserCard from "./UserCard";

const Cards = async () => {
  const res = await fetch("http://localhost:4000/users");
  const users = await res.json();

  console.log(users);

  return (
    <div className="container mx-auto">
      <h1 className="font-bold text-center text-5xl py-10 ">Cards are here </h1>

      <div className=" grid-cols-3 grid gap-10 py-10 ">
        {users.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
};

export default Cards;
