import type { PRODUCT_CATEGORY } from "../constants/enum/product.enum";
import type { IBase } from "./base.interface";

export interface IProduct extends IBase {
  id: string;
  name: string;
  price: number;
  description: string;
  isActive: boolean;
  category: PRODUCT_CATEGORY;
  image: string;
}

// interface IUser extends IBase {
//   id: number;
//   name: string;
//   isAdmin?: boolean;
// }
