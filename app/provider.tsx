"use client";

import React, { useContext, useEffect, useState } from "react";
import Header from "./_components/Header";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useUser } from "@clerk/nextjs";
import { UserDetailContext } from "./context/UserDetailContext";

const Provider = ({ children }: Readonly<{ children: React.ReactNode }>) => {
  const CreateUser = useMutation(api.user.CreateNewUser);
  const [userDetail, setUserDetail] = useState({});
  const TypedUserDetailContext = UserDetailContext as unknown as React.Context<{
    userDetail: object;
    setUserDetail: React.Dispatch<React.SetStateAction<object>>;
  }>;

  const { user } = useUser();

  useEffect(() => {
    if (!user) return;

    void CreateUser({
      name: user.fullName ?? "",
      imageUrl: user.imageUrl,
      email: user.primaryEmailAddress?.emailAddress ?? "",
    });
  }, [user, CreateUser]);

  return (
    <TypedUserDetailContext.Provider value={{ userDetail, setUserDetail }}>
      <div>
        <Header />
        {children}
      </div>
    </TypedUserDetailContext.Provider>
  );
};

export default Provider;

export const useUserDetail = () => {
  return useContext(UserDetailContext);
};
