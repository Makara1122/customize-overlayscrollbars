"use client";

import { useEffect, useRef, useState } from "react";
import StateReceiver from "./StateReceiver";
import Style from "./UserComponent.module.css";
import DialogComponent from "@/pages/dialog";

interface User {
  username: string;
  department: string;
}

export default function UserComponent() {
  const [user, setUser] = useState<User>({ username: "", department: "" });

  const containerStyle = "w-full h-screen flex-col";

  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      console.log(`Users close: ${dialog.returnValue}`);
    };

    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, []);

  return (
    <div className={containerStyle}>
      {/* <StateReceiver user={user} /> */}

      <DialogComponent />
    </div>
  );
}
