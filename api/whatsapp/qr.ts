export default function handler(req, res) {
    // Since serverless functions can't maintain the long-lived WhatsApp client easily,
    // we return a mock QR or a status indicating it's not available in this mode.
    res.status(200).json({
        qr: "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=VercelMockQR"
    });
}
