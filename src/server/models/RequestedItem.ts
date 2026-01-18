import { RequestStatus } from "@/lib/types/request";
import mongoose from "mongoose";

const RequestedItemSchema = new mongoose.Schema(
    {
        requestorName: { type: String, required: true, default: "" },
        itemRequested: { type: String, required: true, default: "" },
        status: { type: String, enum: Object.values(RequestStatus), required: true, default: RequestStatus.PENDING }
    },
    { timestamps: true } // automatically saves/updates requestedCreatedDate and lastEditedDate 
);

export default mongoose.model("RequestedItem", RequestedItemSchema);