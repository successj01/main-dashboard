// src/datatablesource.js
export const userColumns = [
  { field: "id", headerName: "ID", width: 70 },
  {
    field: "user",
    headerName: "User",
    width: 230,
    renderCell: (params) => {
      return (
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <img className="cellWithImg"
            src={params.row.img}
            alt="avatar"
            style={{ width: 32, height: 32, borderRadius: "50%" }}
          />
          {params.row.username}
        </div>
      );
    },
  },
  {
    field:"email", 
    headerName:"Email", 
    width: 230,
  },

  {
    field:"age", 
    headerName:"Age", 
    width: 100,
  },
  {
    field:"status", 
    headerName:"Status", 
    width: 160,
    renderCell:(params)=>{
        return (
            <div className={`cellWithStatus ${params.row.status}`}>{params.row.status}</div>
        );
    },
  },
];

// Sample data
export const userRows = [
  {
    id: 1,
    username: "Snow",
    img: "https://i.pravatar.cc/150?img=1",
    status: "active",
    email: "1snow@gmail.com",
    age: 50,
  },
  {
    id: 2,
    username: "Jamie Lannister",
    img: "https://i.pravatar.cc/150?img=2",
    email: "2snow@gmail.com",
    status: "passive",
    age: 20,

  },
  {
    id: 3,
    username: "Lannister",
    img: "https://i.pravatar.cc/150?img=3",
    email: "3snow@gmail.com",
    status: "pending",
    age: 36,
  },
  {
    id: 4,
    username: "Stark",
    img: "https://i.pravatar.cc/150?img=4",
    email: "4snow@gmail.com",
    status: "active",
    age: 17,
  },
  {
    id: 5,
    username: "Lannister",
    img: "https://i.pravatar.cc/150?img=3",
    email: "5snow@gmail.com",
    status: "pending",
    age: 23,
  },
  {
    id: 6,
    username: "Targaryen",
    img: "https://i.pravatar.cc/150?img=5",
    email: "6snow@gmail.com",
    status: "passive",
    age: 27,
  },
  {
    id: 7,
    username: "Targaryen",
    img: "https://i.pravatar.cc/150?img=5",
    email: "7snow@gmail.com",
    status: "pending",
    age: 20,
  },
  {
    id: 8,
    username: "Targaryen",
    img: "https://i.pravatar.cc/150?img=5",
    email: "8snow@gmail.com",
    status: "active",
    age: 23,
  },
  {
    id: 9,
    username: "Targaryen",
    img: "https://i.pravatar.cc/150?img=5",
    email: "9snow@gmail.com",
    status: "passive",
    age: 23,
  },
  {
    id: 10,
    username: "Jamie Lannister",
    img: "https://i.pravatar.cc/150?img=2",
    email: "10snow@gmail.com",
    status: "active",
    age: 56,

  },
];


