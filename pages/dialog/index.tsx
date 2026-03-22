"use client";

import { useRef } from "react";
import Style from "./dialog.module.css"
import ParentComponent from "@/components/parent/ParentComponent";

export default function DialogComponent() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openDialog = () => {
    dialogRef.current?.showModal();
  };
  const closeDialog = () => {
    console.log(`return value: `, dialogRef.current?.returnValue);
  };

  return (
    <main>
      <ParentComponent />
    </main>
  );
}
