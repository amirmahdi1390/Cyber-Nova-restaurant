import { create } from "zustand";
import products from "../utils/products/products";
let useProducts = create((set) => ({
    products: products ,
    setProducts: (products) => set({ products })
  }))
  export default useProducts