import Container from "@/components/Container";
import ProductImages from "@/components/ProductImages";
import ProductPrice from "@/components/ProductPrice";
import { MdStar } from "react-icons/md";
import { FaEye } from "react-icons/fa";
import AddToCartButton from "@/src/components/AddToCartButton";
import Image from "next/image";
import { paymentImage } from "@/src/assets";

type Review = {
  comment: string;
  reviewerName: string;
  reviewerEmail: string;
  rating?: number;
};

type ProductType = {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage?: number;
  rating?: number;
  brand?: string;
  category?: string;
  tags?: string[];
  images?: string[];
  reviews?: Review[];
};

type PageProps = { params: { id: string } };

async function getData<T>(url: string): Promise<T> {
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error(`Failed to fetch: ${res.status}`);
  return res.json();
}

export default async function SingleProductPage({ params }: PageProps) {
  const product = await getData<ProductType>(
    `https://dummyjson.com/products/${params.id}`
  );

  const regularPrice = product.price;
  const discountedPrice =
    product.discountPercentage && product.discountPercentage > 0
      ? product.price - (product.price * product.discountPercentage) / 100
      : product.price;

  const savings = Math.max(0, regularPrice - discountedPrice);

  return (
    <Container className="py-10 grid grid-cols-1 md:grid-cols-2 gap-10">
      {/* Product Images */}
      <ProductImages images={product.images ?? []} />

      {/* Product Details */}
      <div className="space-y-4">
        <h1 className="text-3xl font-extrabold leading-tight">
          {product.title}
        </h1>

        <div className="flex items-center justify-between gap-4">
          <ProductPrice
            regularPrice={regularPrice}
            discountedPrice={discountedPrice}
          />

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <MdStar
                  key={i}
                  size={20}
                  className={
                    i < Math.round(product.rating ?? 0)
                      ? "text-amber-500"
                      : "text-gray-300"
                  }
                />
              ))}
            </div>
            <p className="text-base font-semibold">
              ({Number(product.rating ?? 0).toFixed(1)} reviews)
            </p>
          </div>
        </div>

        <p className="flex items-center gap-2 text-base">
          <FaEye className="text-gray-700" />
          <span className="font-semibold">250+</span> people are viewing this
          right now
        </p>

        {savings > 0 && (
          <p className="text-gray-800">
            You are saving{" "}
            <span className="text-green-600 font-semibold">
              ${savings.toFixed(2)}
            </span>{" "}
            upon purchase
          </p>
        )}

        <div className="prose max-w-none">
          <p>{product.description}</p>
          <p>1 week warranty</p>
        </div>

        <div className="space-y-2">
          <p>
            <span className="font-semibold">Brand:</span>{" "}
            {product.brand ?? "—"}
          </p>
          <p>
            <span className="font-semibold">Category:</span>{" "}
            <span className="capitalize">{product.category ?? "—"}</span>
          </p>
        </div>

        {product.tags?.length ? (
          <p>
            <span className="font-semibold">Tags:</span>{" "}
            {product.tags
              .map((tag) => tag.charAt(0).toUpperCase() + tag.slice(1))
              .join(", ")}
          </p>
        ) : null}

        <AddToCartButton
          product={product}
          className="rounded-md uppercase font-semibold"
        />

        <div className="bg-[#f7f7f7] p-5 rounded-md flex flex-col items-center justify-center gap-2">
          <Image
            src={paymentImage}
            alt="payment"
            className="w-auto object-cover"
          />
          <p className="font-semibold">Guaranteed safe & secure checkout</p>
        </div>
      </div>

      {/* Product Reviews */}
      {product?.reviews && product.reviews.length > 0 && (
        <div className="p-10 bg-[#f7f7f7] md:col-span-2 flex flex-wrap gap-5">
          {product.reviews.map((item) => (
            <div
              key={item.reviewerName}
              className="bg-white/80 p-5 border border-amazonOrangeDark/50 
                       rounded-md hover:border-amazonOrangeDark hover:bg-white 
                       duration-200 flex flex-col gap-2 w-full md:w-[48%]"
            >
              <p className="text-base font-semibold">{item.comment}</p>
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <MdStar
                    key={i}
                    size={20}
                    className={
                      i < Math.round(item.rating ?? 0)
                        ? "text-amber-500"
                        : "text-gray-300"
                    }
                  />
                ))}
              </div>
              <div className="text-xs">
                <p className="font-semibold">{item.reviewerName}</p>
                <p>{item.reviewerEmail}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </Container>
  );
}
