import "./datatable.scss";
import { DataGrid } from "@mui/x-data-grid";
import { userColumns, userRows } from "../../datatablesource";
import { Link } from "react-router-dom";
import { useState } from "react";

const Datatable = () => {
  const [data,setData] = useState(userRows)


const handleDelete = (id) =>{
  setData(data.filter((item) => item.id !== id));
}
  const actionColumn = [
    { 
      field: "action",
      headerName:"Action",
      width: 220,
      sortable: false,
      renderCell: (params) => {
        return (
          <div className="cellAction">
            <Link to="/users/test" style={{ textDecoration: "none"}}>
             <button className="actionBtn view">View</button>
            </Link>
            <button className="actionBtn delete" onClick={()=>handleDelete(params.row.id)}>Delete</button>
          </div>
        );
      }
    }
  ];

  return (
    <div className="datatable">
      <div className="datatableTitle">
         Add New User
         <Link 
         to="/user/new"  
         className="link">
            Add New
         </Link>
      </div>
      <DataGrid
        className="datagrid"
        rows={data}
        columns={[...userColumns, ...actionColumn]}
        pageSize={9}
        rowsPerPageOptions={[9]}
        checkboxSelection
        disableSelectionOnClick
      />
    </div>
  );
};

export default Datatable;
