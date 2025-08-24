import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Select from "react-select";

function ProductForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isAddMode = !id;
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:8200/api/categories")
      .then((res) => setCategories(res.data))
      .catch(() => toast.error("Failed to fetch categories"));
  }, []);

  useEffect(() => {
    if (!isAddMode) {
      setLoading(true);
      axios
        .get(`http://localhost:8200/api/products/${id}`)
        .then((res) => {
          const product = res.data;
          formik.setValues({
            name: product.name || "",
            description: product.description || "",
            quantity: product.quantity || "",
            categories: product.Categories
              ? product.Categories.map((cat) => ({
                  value: cat.id,
                  label: cat.name,
                }))
              : [],
          });
        })
        .catch(() => toast.error("Failed to fetch product"))
        .finally(() => setLoading(false));
    }
  }, [id]);

  const formik = useFormik({
    initialValues: {
      name: "",
      description: "",
      quantity: "",
      categories: [],
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Product Name is required"),
      description: Yup.string().required("Description is required"),
      quantity: Yup.number()
        .typeError("quantity must be a number")
        .required("quantity is required")
        .min(0, "quantity cannot be negative"),
      categories: Yup.array().min(1, "Select at least one category"),
    }),
    onSubmit: async (values, { resetForm }) => {
      try {
        setLoading(true);
        const payload = {
          name: values.name,
          description: values.description,
          quantity: values.quantity,
          categoryIds: values.categories.map((cat) => cat.value),
        };

        if (isAddMode) {
          await axios.post(`http://localhost:8200/api/products`, payload, {
            headers: {
              "Content-Type": "application/json",
              Authorization: `${localStorage.getItem("token")}`,
            },
          });
          toast.success("Product added successfully!");
        } else {
          await axios.put(`http://localhost:8200/api/products/${id}`, payload, {
            headers: {
              "Content-Type": "application/json",
              Authorization: `${localStorage.getItem("token")}`,
            },
          });
          toast.success("Product updated successfully!");
        }

        navigate("/product");
        resetForm();
      } catch (error) {
        toast.error(
          isAddMode ? `Failed to add product ${error}` : `Failed to update product s${error}`
        );
      } finally {
        setLoading(false);
      }
    },
  });

  if (loading) return <p className="text-white">Loading...</p>;

  return (
    <div className="flex items-center justify-center mt-2">
      <div className="bg-[#09144b] text-white rounded-2xl shadow-lg p-4 w-full max-w-lg">
        <h2 className="text-center text-2xl font-bold mb-4">
          {isAddMode ? "Add Product" : "Edit Product"}
        </h2>
        <form onSubmit={formik.handleSubmit}>
          <div className="mb-4">
            <label
              htmlFor="name"
              className="block mb-1 font-medium text-gray-200"
            >
              Product Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              className="w-full p-2 rounded-md bg-[#1c276f] text-white border border-gray-500 focus:border-blue-400 focus:ring focus:ring-blue-500"
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.name && formik.errors.name && (
              <div className="text-red-400 text-sm mt-1">
                {formik.errors.name}
              </div>
            )}
          </div>
          <div className="mb-4">
            <label
              htmlFor="description"
              className="block mb-1 font-medium text-gray-200"
            >
              Description
            </label>
            <textarea
              id="description"
              name="description"
              rows="3"
              className="w-full p-2 rounded-md bg-[#1c276f] text-white border border-gray-500 focus:border-blue-400 focus:ring focus:ring-blue-500"
              value={formik.values.description}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            ></textarea>
            {formik.touched.description && formik.errors.description && (
              <div className="text-red-400 text-sm mt-1">
                {formik.errors.description}
              </div>
            )}
          </div>
          <div className="mb-4">
            <label
              htmlFor="quantity"
              className="block mb-1 font-medium text-gray-200"
            >
              Quantity
            </label>
            <input
              type="number"
              id="quantity"
              name="quantity"
              className="w-full p-2 rounded-md bg-[#1c276f] text-white border border-gray-500 focus:border-blue-400 focus:ring focus:ring-blue-500"
              value={formik.values.quantity}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.quantity && formik.errors.quantity && (
              <div className="text-red-400 text-sm mt-1">
                {formik.errors.quantity}
              </div>
            )}
          </div>
          <div className="mb-4">
            <label htmlFor="categories" className="block mb-1 font-medium">
              Categories
            </label>
            <Select
              id="categories"
              name="categories"
              options={categories.map((cat) => ({
                value: cat.id,
                label: cat.name,
              }))}
              isMulti
              value={formik.values.categories}
              onChange={(selected) =>
                formik.setFieldValue("categories", selected)
              }
              onBlur={formik.handleBlur}
              className="text-black bg-[#1c276f]"
              classNamePrefix="select"
              placeholder="Select categories"
              styles={{ backgroundColor: "#1c276f" }}
            />
            {formik.touched.categories && formik.errors.categories && (
              <div className="text-red-400 text-sm mt-1">
                {formik.errors.categories}
              </div>
            )}
          </div>
          <div className="flex justify-between mt-6">
            <button
              type="button"
              onClick={() => navigate("/product")}
              className="px-4 py-2 rounded-lg bg-gray-600 hover:bg-gray-700 text-white"
            >
              Back
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white"
            >
              {isAddMode ? "Add Product" : "Update Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProductForm;
