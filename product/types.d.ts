import { IProduct } from "@store-shared/product/types";

export declare interface IDonatableProduct extends IProduct {
    isDonation: boolean;
    isSetYourOwnAmount: boolean;
}
