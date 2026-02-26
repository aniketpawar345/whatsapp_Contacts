export default function handler(req, res) {
    const mockChats = [
        { id: "1@c.us", name: "Sample Chat 1", unreadCount: 0, isGroup: false },
        { id: "2@g.us", name: "Project Group", unreadCount: 5, isGroup: true },
        { id: "3@c.us", name: "Support AI", unreadCount: 1, isGroup: false },
    ];
    res.status(200).json(mockChats);
}
