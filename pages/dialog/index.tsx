"use client";

import { useRef } from "react";
import Style from "./dialog.module.css"

export default function DialogComponent() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openDialog = () => {
    dialogRef.current?.showModal();
  };
  const closeDialog = () => {
    console.log(`return value: `, dialogRef.current?.returnValue);
  };

  return (
    <>
      <button onClick={openDialog}>Open dialog</button>

      <dialog className={Style.modal} ref={dialogRef} id="myDialog" onClose={closeDialog} style={{
        width: "200px",
        height: "150px",
        border: "1px solid salmon",
        position: "absolute",
        top: "50%",
        left: "50%",
        translate: "-50% -50%"
      }}>
        <form method="dialog">
          <p>Agree team and service!</p>
          <button
            type="submit"
            value={"yes"}
            style={{ marginRight: "30px" }}
            onClick={closeDialog}>
            yes
          </button>
          <button type="submit" value={"no"} onClick={closeDialog}>
            no
          </button>
        </form>
      </dialog>
    </>
  );
}
