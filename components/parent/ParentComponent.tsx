"use client"

import React, { HtmlHTMLAttributes, useState } from "react";
import style from "./parent.module.css"
import { OverlayScrollbarsComponent } from "overlayscrollbars-react";

type Student = {
  studentId: number;
  stundentName: string;
  grade: string;
  gender: string;
  score: string;
  province: string;
};

type StudentName = {
  studentName: string;
};

export default function ParentComponent() {

  const students: Student[] = [
  {
    studentId: 1,
    stundentName: "Makara",
    grade: "5",
    gender: "male",
    score: "very good",
    province: "Kampot",
  },
  {
    studentId: 2,
    stundentName: "Dara",
    grade: "11",
    gender: "male",
    score: "good",
    province: "Phnom Penh",
  },
  {
    studentId: 3,
    stundentName: "Sreymom",
    grade: "8",
    gender: "female",
    score: "excellent",
    province: "Siem Reap",
  },
  {
    studentId: 4,
    stundentName: "Bopha",
    grade: "6",
    gender: "female",
    score: "good",
    province: "Battambang",
  },
  {
    studentId: 5,
    stundentName: "Visal",
    grade: "10",
    gender: "male",
    score: "average",
    province: "Kandal",
  },
  {
    studentId: 6,
    stundentName: "Chanthy",
    grade: "9",
    gender: "female",
    score: "very good",
    province: "Takeo",
  },
  {
    studentId: 7,
    stundentName: "Rathana",
    grade: "12",
    gender: "male",
    score: "excellent",
    province: "Kampong Cham",
  },
  {
    studentId: 8,
    stundentName: "Sokunthea",
    grade: "7",
    gender: "female",
    score: "good",
    province: "Prey Veng",
  },
  {
    studentId: 9,
    stundentName: "Piseth",
    grade: "11",
    gender: "male",
    score: "average",
    province: "Kratie",
  },
  {
    studentId: 10,
    stundentName: "Molika",
    grade: "4",
    gender: "female",
    score: "very good",
    province: "Sihanoukville",
  },
];
  const [openList, setOpenList] = useState(false);
  const [student, setStudent] = useState("");
  const [search, setSearch] = useState("");
  const handleOpenList = () => {
    setOpenList(!openList);
    console.log(`open list: `, openList);
  };
  const getStudent = (studentName: string) => {
    setStudent(studentName);
    console.log(`student: `, studentName);
    setOpenList(!openList);
    setSearch("");
  };
  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value);
    console.log(`value: `, search);
  };


  return (
    <>
      <main className="m-10">
        
        <OverlayScrollbarsComponent
        // where to customize
        >

          <table className={style.table}>
          <thead>
            <tr>
              <th>Username</th>
              <th>Email</th>
              <th>Id</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Makara</td>
              <td>lajr182@gmail.com</td>
              <td>001</td>
            </tr>
            <tr>
              <td>Makara</td>
              <td>lajr182@gmail.com</td>
              <td>001</td>
            </tr>
            <tr>
              <td>Makara</td>
              <td>lajr182@gmail.com</td>
              <td>001</td>
            </tr>
            <tr>
              <td>Makara</td>
              <td>lajr182@gmail.com</td>
              <td>001</td>
            </tr>
            <tr>
              <td>Makara</td>
              <td>lajr182@gmail.com</td>
              <td>001</td>
            </tr>           
            <tr>
              <td>Makara</td>
              <td>lajr182@gmail.com</td>
              <td>001</td>
            </tr>           
            <tr>
              <td>Makara</td>
              <td>lajr182@gmail.com</td>
              <td>001</td>
            </tr>           
            <tr>
              <td>Makara</td>
              <td>lajr182@gmail.com</td>
              <td>001</td>
            </tr><tr>
              <td>Makara</td>
              <td>lajr182@gmail.com</td>
              <td>001</td>
            </tr><tr>
              <td>Makara</td>
              <td>lajr182@gmail.com</td>
              <td>001</td>
            </tr><tr>
              <td>Makara</td>
              <td>lajr182@gmail.com</td>
              <td>001</td>
            </tr><tr>
              <td>Makara</td>
              <td>lajr182@gmail.com</td>
              <td>001</td>
            </tr>
          </tbody>
        </table>

        </OverlayScrollbarsComponent>
      </main>
    </>
  );
}
