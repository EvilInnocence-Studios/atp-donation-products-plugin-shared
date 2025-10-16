import { NewObj } from "@core-shared/express/types";

export declare interface IDonation {
    id: string;
    userId: string;
    amount: number;
    productId: string;
    orderId: string | null;
    createdAt: string;
    status: "pending" | "completed";
    transactionId: string;
    note: string;
}

export type NewDonation = NewObj<IDonation>;