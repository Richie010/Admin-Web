import { UserCircleIcon } from '@heroicons/react/24/solid'
import { useState } from 'react'
import API from '../components/config'

interface ProductFormData {
  prdname: string
  prddesc: string
  photos: File[]
}

export default function ProductForm() {
  const [formData, setFormData] = useState<ProductFormData>({
    prdname: '',
    prddesc: '',
    photos: [],
  })

  // Handle input changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, files } = e.target as HTMLInputElement
    if (name === 'photos' && files) {
      setFormData((prev) => ({ ...prev, photos: Array.from(files) }))
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }))
    }
  }

  // Handle form submit
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (formData.photos.length < 5) {
      alert('Please upload at least 5 images.')
      return
    }

    try {
      const data = new FormData()

      // Wrap product info as JSON under "product" key
      const productJson = {
        prdname: formData.prdname,
        prddesc: formData.prddesc,
      }
      data.append('product', new Blob([JSON.stringify(productJson)], { type: 'application/json' }))

      // Append photos under "images" key for Spring backend
      formData.photos.forEach((photo) => data.append('images', photo))

      const response = await fetch(API.PRODUCTS.UPDATE, {
        method: 'POST',
        body: data,
      })

      if (!response.ok) {
        throw new Error('Failed to submit product')
      }

      alert('Product added successfully!')
      setFormData({ prdname: '', prddesc: '', photos: [] })
    } catch (error: unknown) {
      if (error instanceof Error) {
        alert(error.message)
      } else {
        alert(String(error))
      }
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="space-y-12">
        <div className="border-b border-gray-900/10 pb-12">
          <h2 className="text-base/7 font-semibold text-gray-900">Product Details</h2>
          <p className="mt-1 text-sm/6 text-gray-600">Add your product information below.</p>

          <div className="mt-10 grid a-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
            {/* Product Name */}
            <div className="sm:col-span-4">
              <label htmlFor="prdname" className="block text-sm/6 font-medium text-gray-900">
                Product Name
              </label>
              <input
                type="text"
                name="prdname"
                id="prdname"
                value={formData.prdname}
                onChange={handleChange}
                placeholder="Awesome Gadget"
                className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                required
              />
            </div>

            {/* Description */}
            <div className="col-span-full">
              <label htmlFor="description" className="block text-sm/6 font-medium text-gray-900">
                Description
              </label>
              <textarea
                name="prddesc"
                id="prddesc"
                rows={3}
                value={formData.prddesc}
                onChange={handleChange}
                placeholder="Describe your product here."
                className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                required
              />
            </div>

            {/* Photo Upload */}
            <div className="col-span-full">
              <label htmlFor="photos" className="block text-sm/6 font-medium text-gray-900">
                Product Photos (Minimum 5)
              </label>
              <div className="mt-2 flex flex-wrap gap-3">
                {formData.photos.length > 0 ? (
                  formData.photos.map((photo, idx) => (
                    <img
                      key={idx}
                      src={URL.createObjectURL(photo)}
                      alt={`Preview ${idx}`}
                      className="h-12 w-12 rounded-md object-cover"
                    />
                  ))
                ) : (
                  <UserCircleIcon aria-hidden="true" className="h-12 w-12 text-gray-300" />
                )}
              </div>
              <input
                id="photos"
                name="photos"
                type="file"
                accept="image/*"
                multiple
                onChange={handleChange}
                className="mt-2 block cursor-pointer rounded-md bg-white text-sm text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
              />
              <p className="mt-2 text-xs/5 text-gray-600">
                Upload at least 5 images. PNG, JPG, GIF up to 10MB each.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-end gap-x-6">
        <button
          type="reset"
          onClick={() => setFormData({ prdname: '', prddesc: '', photos: [] })}
          className="text-sm/6 font-semibold text-gray-900"
        >
          Reset
        </button>
        <button
          type="submit"
          className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          Add Product
        </button>
      </div>
    </form>
  )
}
