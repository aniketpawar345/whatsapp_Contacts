import type { VercelRequest, VercelResponse } from "@vercel/node";

export default function handler(req: VercelRequest, res: VercelResponse) {
    res.status(200).json({
        ready: true,
        hasQR: false,
        user: {
            name: "Vercel User",
            number: "1234567890"
        }
    });
}
