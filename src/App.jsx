import React, { useState, useEffect } from "react";
import productsService from "./services/productService";
import axiosClient from "./api/axiosClient";

const App = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");

  const [catName, setCatName] = useState("");
  const [catDescription, setCatDescription] = useState("");

  const [editingId, setEdittingId] = useState(null);
  const [editingCatId, setEditingCatId] = useState(null);

  const loadData = async () => {
    try {
      const productRes = await productsService.getProduct();
      setProducts(productRes.data);
      
      const categoryRes = await axiosClient.get("/categories");
      setCategories(categoryRes.data);
    } catch (error) {
      console.error("Load Data Fail", error);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleEdit = (product) => {
    setEdittingId(product.id);
    setName(product.name);
    setPrice(product.price);
    setStock(product.stock);
  };

  const resetForm = () => {
    setEdittingId(null);
    setName("");
    setPrice("");
    setStock("");
  };

  const handleSubmit = async () => {
    const productData = { name, price, stock };
    try {
      if (editingId) {
        await productsService.updateProduct(editingId, productData);
      } else {
        await productsService.createProduct(productData);
      }
      loadData();
      resetForm();
    } catch (error) {
      console.error("Failed to create or update product:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await productsService.deleteProduct(id);
      loadData();
    } catch (error) {
      console.error("Failed to delete product:", error);
    }
  };

  const categoriesService = {
    createCategory(data) {
      return axiosClient.post("/categories", data);
    },
    updateCategory(id, data) {
      return axiosClient.put(`/categories/${id}`, data);
    },
    deleteCategory(id) {
      return axiosClient.delete(`/categories/${id}`);
    }
  };

  const handleEditCategory = (category) => {
    setEditingCatId(category.id);
    setCatName(category.name);
    setCatDescription(category.description);
  };

  const resetCategoryForm = () => {
    setEditingCatId(null);
    setCatName("");
    setCatDescription("");
  };

  const handleSubmitCategory = async () => {
    const categoryData = { name: catName, description: catDescription };
    try {
      if (editingCatId) {
        await categoriesService.updateCategory(editingCatId, categoryData);
      } else {
        await categoriesService.createCategory(categoryData);
      }
      loadData();
      resetCategoryForm();
    } catch (error) {
      console.error("Failed to save category:", error);
    }
  };

  const handleDeleteCategory = async (id) => {
    try {
      await categoriesService.deleteCategory(id);
      loadData();
    } catch (error) {
      console.error("Failed to delete category:", error);
    }
  };

  return (
    <div className="container mt-4 mb-5">
      <h1 className="mb-4 text-dark fw-bold">Categories list</h1>
      <div className="mb-4">
        <h5>{editingCatId ? "Edit Category" : "Add Category"}</h5>
        <div className="row g-2">
          <div className="col">
            <input
              type="text"
              className="form-control"
              placeholder="Category Name"
              value={catName}
              onChange={(e) => setCatName(e.target.value)}
            />
          </div>
          <div className="col">
            <input
              type="text"
              className="form-control"
              placeholder="Description"
              value={catDescription}
              onChange={(e) => setCatDescription(e.target.value)}
            />
          </div>
          <div className="col-auto">
            <button
              className={editingCatId ? "btn btn-success" : "btn btn-primary"}
              onClick={handleSubmitCategory}
            >
              {editingCatId ? "บันทึกการแก้ไข" : "เพิ่ม"}
            </button>
          </div>
          {editingCatId && (
            <div className="col-auto">
              <button className="btn btn-secondary" onClick={resetCategoryForm}>
                ยกเลิก
              </button>
            </div>
          )}
        </div>
      </div>

      <table className="table table-bordered table-striped mb-5">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Description</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((cat) => (
            <tr key={cat.id}>
              <td>{cat.id}</td>
              <td>{cat.name}</td>
              <td>{cat.description}</td>
              <td>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => handleEditCategory(cat)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDeleteCategory(cat.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h1 className="mb-4 text-dark fw-bold">Products list</h1>
      <div className="mb-4">
        <h5>{editingId ? "Edit Product" : "Add Product"}</h5>
        <div className="row g-2">
          <div className="col">
            <input
              type="text"
              className="form-control"
              placeholder="Product Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="col">
            <input
              type="number"
              className="form-control"
              placeholder="Product Price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </div>
          <div className="col">
            <input
              type="number"
              className="form-control"
              placeholder="Product Stock"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
            />
          </div>
          <div className="col-auto">
            <button
              className={editingId ? "btn btn-success" : "btn btn-primary"}
              onClick={handleSubmit}
            >
              {editingId ? "บันทึกการแก้ไข" : "เพิ่ม"}
            </button>
          </div>
          {editingId && (
            <div className="col-auto">
              <button className="btn btn-secondary" onClick={resetForm}>
                ยกเลิก
              </button>
            </div>
          )}
        </div>
      </div>

      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Price</th>
            <th>Amount</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {products.map((prd) => (
            <tr key={prd.id}>
              <td>{prd.id}</td>
              <td>{prd.name}</td>
              <td>{prd.price}</td>
              <td>{prd.stock}</td>
              <td>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => handleEdit(prd)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(prd.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default App;