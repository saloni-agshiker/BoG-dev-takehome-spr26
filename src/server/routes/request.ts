import { MockCreateItemRequest } from "@/lib/types/mock/request";
import { Router, Request, Response } from "express";
import RequestedItem from "../models/RequestedItem";

// creates mini Express app (group of routes related to authentication)
const router = Router();

// `PUT /api/request` - creates a requested item
router.put("/", async (req: Request<unknown, unknown, MockCreateItemRequest>, res: Response) => {
    try {
        const { requestorName, itemRequested } = req.body;
        if (!requestorName || !itemRequested ) return res.status(400).json({ message: "Required info is missing."});
        const newRequestedItem = await RequestedItem.create( { requestorName, itemRequested } );
        return res.json(newRequestedItem);
    } catch (err: unknown) {
        console.log(err);
        res.status(500).json({ message: "Server error"});
    }
});

// `GET /api/request?page=_` or `GET /api/request?status=pending` - gets requested items
router.get("/", async (req: Request, res: Response) => {
    try {
        if (req.query.status) {
            const status = req.query.status as string;
            const items = await RequestedItem.find({ status });
            return res.json(items);
        } else {
            const page = parseInt(req.query.page as string) || 1;
            const pageSize = 6;
            const skip = (page - 1) * pageSize;
            const items = await RequestedItem.find().sort({ createdAt: -1 }).skip(skip).limit(pageSize);
            return res.json(items);
        }
    } catch (err: unknown) {
        console.log(err);
        res.status(500).json({ message: "Server error" });
    }
});

// `PATCH /api/request` - updates a request
router.patch("/", async (req: Request, res: Response) => {
    try {
        const { id, status } = req.body;
        const items = await RequestedItem.findByIdAndUpdate(
            id, 
            (status && { status } ),
            { new: true }
        );
        return res.json(items);
    } catch (err: unknown) {
        console.log(err);
        res.status(500).json({ message: "Server error" });
    }
});

export default router;