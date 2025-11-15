/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Tab,
  TabGroup,
  TabList,
  TabPanel,
  TabPanels,
} from '@headlessui/react';
import { StarIcon } from '@heroicons/react/20/solid';
import { HeartIcon, MinusIcon, PlusIcon } from '@heroicons/react/24/outline';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../components/config';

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

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}

export default function ProductDetails() {
  const { prdid } = useParams<{ prdid: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch(`${API.PRODUCTS.UPDATE}/${prdid}`);
        const data = await res.json();
        setProduct(data);
      } catch (error) {
        console.error('Error fetching product details:', error);
      } finally {
        setLoading(false);
      }
    }
    if (prdid) fetchProduct();
  }, [prdid]);

  if (loading) return <p className="text-center mt-10">Loading product details...</p>;
  if (!product) return <p className="text-center mt-10 text-red-600">Product not found.</p>;

  // Convert Base64 images properly
  const productImages =
    product.productImage?.length
      ? product.productImage.map((img, index) => ({
          id: img.id ?? index,
          name: `Product Image ${index + 1}`,
          src: img.imageData
            ? img.imageData.startsWith('data:image')
              ? img.imageData
              : `data:image/jpeg;base64,${img.imageData}`
            : 'https://placehold.co/300x300?text=No+Image',
          alt: product.prdname,
        }))
      : [
          {
            id: 0,
            name: 'No Image',
            src: 'https://placehold.co/300x300?text=No+Image',
            alt: 'No image available',
          },
        ];

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-4xl lg:px-8">

        <div className="lg:grid lg:grid-cols-2 lg:items-start lg:gap-x-8">

          {/* =========================
              IMAGE GALLERY
          ========================== */}
          <TabGroup>
            {/* ⭐ MAIN IMAGE VIEWER */}
            <TabPanels>
              {productImages.map((image) => (
                <TabPanel key={image.id}>
                  <img
                    alt={image.alt}
                    src={image.src}
                    className="w-full h-[350px] sm:h-[450px] object-cover rounded-xl shadow"
                  />
                </TabPanel>
              ))}
            </TabPanels>

            {/* ⭐ THUMBNAILS */}
            <TabList>

              {/* 👉 MOBILE THUMBNAILS */}
              <div className="sm:hidden flex gap-3 mt-4 overflow-x-auto scrollbar-hide">
                {productImages.map((image) => (
                  <Tab key={image.id} className="focus:outline-none">
                    {({ selected }) => (
                      <img
                        src={image.src}
                        className={`h-20 w-20 rounded-md object-cover flex-shrink-0 ${
                          selected
                            ? 'ring-2 ring-indigo-600'
                            : 'opacity-70 hover:opacity-100'
                        }`}
                      />
                    )}
                  </Tab>
                ))}
              </div>

              {/* 👉 DESKTOP THUMBNAILS */}
              <div className="hidden sm:grid grid-cols-5 gap-4 mt-4">
                {productImages.map((image) => (
                  <Tab key={image.id} className="focus:outline-none">
                    {({ selected }) => (
                      <img
                        src={image.src}
                        className={`h-24 w-full rounded-md object-cover cursor-pointer ${
                          selected
                            ? 'ring-2 ring-indigo-600'
                            : 'opacity-60 hover:opacity-100'
                        }`}
                      />
                    )}
                  </Tab>
                ))}
              </div>

            </TabList>
          </TabGroup>

          {/* =========================
              PRODUCT INFO
          ========================== */}
          <div className="mt-10 px-4 sm:mt-0 sm:px-0">

            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              {product.prdname}
            </h1>

            <p className="text-gray-700 mt-3">
              {product.prddesc || 'No description available for this product.'}
            </p>

            {/* ⭐ Reviews */}
            <div className="mt-4 flex items-center">
              {[0, 1, 2, 3, 4].map((i) => (
                <StarIcon
                  key={i}
                  className={classNames(
                    "size-5 shrink-0",
                    i < 4 ? "text-yellow-400" : "text-gray-300"
                  )}
                />
              ))}
              <p className="ml-2 text-sm text-gray-500">No reviews yet</p>
            </div>

            {/* ⭐ Buttons */}
            <div className="mt-8 flex">
             
              <button
                type="button"
                className="ml-4 p-3 rounded-md hover:bg-gray-100 text-gray-500"
              >
                <HeartIcon className="size-6" />
              </button>
            </div>

            {/* ⭐ Accordin for details */}
            <section className="mt-12">
              <Disclosure>
                <DisclosureButton className="group flex w-full justify-between py-4 text-left">
                  <span className="text-sm font-medium text-gray-900">
                    Product Details
                  </span>
                  <span>
                    <PlusIcon className="size-6 text-gray-400 group-data-open:hidden" />
                    <MinusIcon className="hidden size-6 text-indigo-500 group-data-open:block" />
                  </span>
                </DisclosureButton>

                <DisclosurePanel className="pb-4 text-sm text-gray-700">
                  {product.prddesc || "No additional details available."}
                </DisclosurePanel>
              </Disclosure>
            </section>

          </div>
        </div>

      </div>
    </div>
  );
}
