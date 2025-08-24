import React, { useEffect, useState } from "react";
import axios from "axios";
import { DataGrid } from "@mui/x-data-grid";
import moment from "moment";
import { Link, useNavigate } from "react-router-dom";

function Product() {
  const [data, setData] = useState([]);
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const columns = [
    { field: "id", headerName: "ID", width: 70 },
    { field: "displayId", headerName: "Product ID", width: 120 },
    {
      field: "action",
      headerName: "Action",
      width: 150,
      renderCell: (params) => (
        <div className="flex space-x-2 mt-1">
          <Link
            to={`/product/edit/${params.row.id}`}
            className="bg-green-600 text-white w-[90px] h-[36px] flex items-center justify-center rounded no-underline"
            style={{ textDecoration: "none" }}
          >
            Edit
          </Link>

          <button
            onClick={() => handleDelete(params.row.id)}
            className="bg-red-600 text-white w-[90px] h-[36px] flex items-center justify-center rounded"
          >
            Delete
          </button>
        </div>
      ),
    },
    { field: "name", headerName: "Name", width: 150 },
    { field: "description", headerName: "Description", width: 150 },
    { field: "quantity", headerName: "Quantity", width: 200 },
    {
      field: "categories",
      headerName: "Categories",
      width: 200,
    },
    {
      field: "createdAt",
      headerName: "Created At",
      width: 200,
    },
    { field: "updatedAt", headerName: "Updated At", width: 200 },
  ];

  const rows = data.map((product, index) => ({
    displayId: `${index + 1}`,
    id: product.id,
    name: product.name,
    description: product.description,
    quantity: product.quantity,
    categories: product.Categories.map((cat) => cat.name).join(", "),
    createdAt: moment(product.createdAt).format("MMMM Do YYYY, h:mm:ss a"),
    updatedAt: moment(product.updatedAt).format("MMMM Do YYYY, h:mm:ss a"),
  }));

  const filteredRows = rows.filter(
    (row) =>
      row.id.toString().includes(search) ||
      row.name.toLowerCase().includes(search.toLowerCase()) ||
      row.description.toLowerCase().includes(search.toLowerCase()) ||
      row.quantity.toString().includes(search)
  );

  const getAllProduct = () => {
    axios
      .get("http://localhost:8200/api/products")
      .then((res) => setData(res?.data?.data))
      .catch((err) => console.log(err));
  };

  const handleDelete = async (id) => {
    try {
      const response = await axios.delete(
        `http://localhost:8200/api/products/${id}`
      );
      if (response.status === 200) {
        // setData(data.filter((product) => product.id !== id));
        getAllProduct();
        navigate("/product");
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getAllProduct();
  }, []);

  return (
    <>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          height: "auto",
          padding: "20px",
        }}
      >
        <div className="flex justify-between mb-1">
          <h2>Product Data</h2>
          <div className="flex gap-2">
            <Link
              to="/product/add"
              className="bg-[#07104a] text-white rounded no-underline p-2"
              style={{ textDecoration: "none" }}
            >
              Add Product
            </Link>
            <div className="gap-2 mt-2">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border border-gray-400 rounded px-2 text-white w-full"
                placeholder="Search"
              />
            </div>
          </div>
        </div>

        {data.length > 0 ? (
          <div className="bg-[#07104a] p-2 rounded-md">
            <DataGrid
              columns={columns}
              rows={filteredRows}
              pageSize={5}
              rowsPerPageOptions={[5, 10, 20]}
              checkboxSelection
              disableSelectionOnClick
            />
          </div>
        ) : (
          <p>No Product found.</p>
        )}
      </div>
    </>
  );
}

export default Product;
