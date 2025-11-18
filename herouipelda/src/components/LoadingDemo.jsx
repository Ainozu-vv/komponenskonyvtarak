import { Spinner, User,Skeleton } from "@heroui/react";
import React, { useState } from "react";

const LoadingDemo = () => {
  const [isLoading, setLoading] = useState(true);


  setTimeout(function(){
        setLoading(false)
   },3000); 


if (isLoading){
    return (
           <div className="max-w-[300px] w-full flex items-center gap-3">
      <div>
        <Skeleton className="flex rounded-full w-12 h-12" />
      </div>
      <div className="w-full flex flex-col gap-2">
        <Skeleton className="h-3 w-1/5 rounded-lg" />
        <Skeleton className="h-3 w-2/5 rounded-lg" />
      </div>
    </div>
    )
}

  /*if (isLoading) {
    return <Spinner />;
  }*/

  return (
    <User
      avatarProps={{
        src: "https://i.pravatar.cc/150?u=a04258114e29026702d",
      }}
      description="Product Designer"
      name="Jane Doe"
    />
  );
};

export default LoadingDemo;
