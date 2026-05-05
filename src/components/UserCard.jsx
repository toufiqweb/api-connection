import { Avatar, Card } from "@heroui/react";
import Image from "next/image";
import React from "react";

const UserCard = ({ user }) => {
  return (
    <Card className=" gap-2">
      <Card.Header>
        <Card.Title>{user.name}</Card.Title>
        <Card.Description>{user.email}</Card.Description>
      </Card.Header>
      <Card.Footer className="flex gap-2">
        <Avatar aria-label="Martha's profile picture" className="size-5">
          <Avatar.Image
            alt="Martha's avatar"
            src="https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/red.jpg"
          />
        </Avatar>
        <span className="text-xs">{user.role}</span>
      </Card.Footer>
    </Card>
  );
};

export default UserCard;
