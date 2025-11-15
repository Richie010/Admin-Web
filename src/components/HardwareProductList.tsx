/* eslint-disable @typescript-eslint/no-unused-vars */
import { useEffect, useState } from "react";
import { StarIcon } from "@heroicons/react/20/solid";
import { useNavigate } from "react-router-dom";
import API from "../components/config";
import { UserCircleIcon } from "@heroicons/react/24/solid";

interface ProductImage {
  id: number | null;
  imageData: string | null;
  productid: number | null;
  imagePath: string | null;
}

interface Product {
  prdid: number;
  prdname: string;
  prddesc: string | null;
  crtdate: string | null;
  productImage: ProductImage[];
}

interface ProductFormData {
  prdname: string;
  prddesc: string;
  photos: File[];
}

export default function Hardware() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [updatedName, setUpdatedName] = useState("");
  const [updatedDesc, setUpdatedDesc] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);

  const [formData, setFormData] = useState<ProductFormData>({
    prdname: "",
    prddesc: "",
    photos: [],
  });

  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    try {
      const res = await fetch(API.PRODUCTS.ALL);
      const data = await res.json();
      setProducts(data);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  }

  // ====================================================
  // DELETE PRODUCT
  // ====================================================
  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      const res = await fetch(`${API.PRODUCTS.DELETE}/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        alert("Product deleted successfully!");
        fetchProducts();
      } else {
        alert("Failed to delete product!");
      }
    } catch (error) {
      console.error("Error deleting product:", error);
      alert("An error occurred while deleting the product.");
    }
  };

  // ====================================================
  // UPDATE PRODUCT MODAL HANDLERS
  // ====================================================
  const openUpdateModal = (product: Product) => {
    setSelectedProduct(product);
    setUpdatedName(product.prdname);
    setUpdatedDesc(product.prddesc || "");
  };

  const closeModal = () => {
    setSelectedProduct(null);
    setUpdatedName("");
    setUpdatedDesc("");
  };

  const handleUpdate = async () => {
    if (!selectedProduct) return;
    if (!updatedName.trim()) {
      alert("Product name cannot be empty!");
      return;
    }

    const updatedProduct = {
      ...selectedProduct,
      prdname: updatedName.trim(),
      prddesc: updatedDesc.trim(),
    };

    try {
      const res = await fetch(API.PRODUCTS.UPDATE, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedProduct),
      });

      if (res.ok) {
        alert("Product updated successfully!");
        closeModal();
        fetchProducts();
      } else {
        alert("Failed to update product!");
      }
    } catch (error) {
      console.error("Error updating product:", error);
      alert("An error occurred while updating the product.");
    }
  };

  // ====================================================
  // ADD PRODUCT HANDLERS
  // ====================================================
  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, files } = e.target as HTMLInputElement;
    if (name === "photos" && files) {
      setFormData((prev) => ({ ...prev, photos: Array.from(files) }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleAddProduct = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (formData.photos.length < 5) {
      alert("Please upload at least 5 images.");
      return;
    }

    try {
      const data = new FormData();

      const productJson = {
        prdname: formData.prdname,
        prddesc: formData.prddesc,
      };

      data.append("product", new Blob([JSON.stringify(productJson)], { type: "application/json" }));

      formData.photos.forEach((photo) => data.append("images", photo));

      const response = await fetch(API.PRODUCTS.ADD, {
        method: "POST",
        body: data,
      });

      if (!response.ok) throw new Error("Failed to submit product");

      alert("Product added successfully!");
      setShowAddModal(false);
      setFormData({ prdname: "", prddesc: "", photos: [] });
      fetchProducts();
    } catch (error) {
      alert(error instanceof Error ? error.message : String(error));
    }
  };

  // ====================================================
  // LOADING VIEW
  // ====================================================
  if (loading) return <p className="text-center mt-10">Loading products...</p>;

  return (
    <div className="bg-white min-h-screen py-8">
      <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">

        {/* Header + Add button */}
        <div className="flex justify-between items-center px-4">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Product Management
          </h2>

          {/* Add Product Button */}
          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 shadow"
          >
            + Add Product
          </button>
        </div>

        {/* PRODUCT GRID */}
        <div className="-mx-px grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 border-l border-t border-gray-200">
          {products.map((product) => {
            const matchedImage = product.productImage?.find(
              (img) => img.imageData && img.imageData.trim() !== ""
            );

            let imageSrc = "https://placehold.co/200x200?text=No+Image";

            if (matchedImage?.imageData) {
              imageSrc = matchedImage.imageData.startsWith("data:image")
                ? matchedImage.imageData
                : `data:image/jpeg;base64,${matchedImage.imageData}`;
            }

            return (
              <div
                key={product.prdid}
                className="group relative border-r border-b border-gray-200 p-4 sm:p-6 flex flex-col justify-between"
              >
                <div>
                  <img
                    src={imageSrc}
                    alt={product.prdname}
                    className="aspect-square rounded-lg bg-gray-200 object-cover group-hover:opacity-75 cursor-pointer w-full"
                    onClick={() => navigate(`/product/${product.prdid}`)}
                  />

                  <div className="pt-6 text-center">
                    <h3 className="text-base font-medium text-gray-900">
                      {product.prdname}
                    </h3>
                    <p className="mt-2 text-sm text-gray-600 line-clamp-2">
                      {product.prddesc || "No description available."}
                    </p>

                    <div className="mt-3 flex flex-col items-center">
                      <div className="flex items-center">
                        {[0, 1, 2, 3, 4].map((rating) => (
                          <StarIcon
                            key={rating}
                            aria-hidden="true"
                            className="text-yellow-400 h-5 w-5"
                          />
                        ))}
                      </div>
                      <p className="mt-1 text-sm text-gray-500">No reviews yet</p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex justify-center gap-4">
                  <button
                    onClick={() => openUpdateModal(product)}
                    className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700"
                  >
                    Update
                  </button>

                  <button
                    onClick={() => handleDelete(product.prdid)}
                    className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700"
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ==========================
           UPDATE PRODUCT MODAL
      ========================== */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96 shadow-lg relative">
            <h3 className="text-lg font-semibold mb-4">Update Product</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Product Name</label>
                <input
                  type="text"
                  value={updatedName}
                  onChange={(e) => setUpdatedName(e.target.value)}
                  className="w-full rounded-md border p-2"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea
                  value={updatedDesc}
                  onChange={(e) => setUpdatedDesc(e.target.value)}
                  rows={3}
                  className="w-full rounded-md border p-2"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button onClick={closeModal} className="px-4 py-2 rounded bg-gray-200">
                Cancel
              </button>
              <button onClick={handleUpdate} className="px-4 py-2 rounded bg-indigo-600 text-white">
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==========================
           ADD PRODUCT MODAL
      ========================== */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-[450px] max-h-[90vh] overflow-y-auto shadow-xl">
            <h3 className="text-lg font-semibold mb-4">Add Product</h3>

            <form onSubmit={handleAddProduct}>
              <div className="space-y-6">

                <div>
                  <label className="block text-sm font-medium">Product Name</label>
                  <input
                    type="text"
                    name="prdname"
                    value={formData.prdname}
                    onChange={handleFormChange}
                    className="w-full border rounded-md p-2"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium">Description</label>
                  <textarea
                    name="prddesc"
                    value={formData.prddesc}
                    onChange={handleFormChange}
                    rows={3}
                    className="w-full border rounded-md p-2"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium">Product Photos (Min 5)</label>
                  <div className="flex gap-3 mt-2 flex-wrap">
                    {formData.photos.length > 0 ? (
                      formData.photos.map((photo, idx) => (
                        <img
                          key={idx}
                          src={URL.createObjectURL(photo)}
                          className="h-14 w-14 rounded-md object-cover"
                        />
                      ))
                    ) : (
                      <UserCircleIcon className="h-14 w-14 text-gray-300" />
                    )}
                  </div>

                  <input
                    id="photos"
                    name="photos"
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleFormChange}
                    className="mt-2 block w-full border p-2 rounded-md"
                  />
                </div>

              </div>

              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 bg-gray-300 rounded"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 text-white rounded"
                >
                  Add Product
                </button>
              </div>
            </form>

          </div>
        </div>
      )}
    </div>
  );
}
