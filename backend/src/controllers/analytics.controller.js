const {
    getDashboardStats,
    getUrlAnalytics,
} = require("../services/analytics.service");

// GET /api/urls/dashboard
async function dashboard(req, res) {
    try {
        const userId = req.user.id;

        const stats = await getDashboardStats(userId);

        return res.status(200).json(stats);
    } catch (error) {
        console.error(error);

        return res.status(500).json({
            error: "Internal server error",
        });
    }
}

// GET /api/urls/:id/analytics
async function analytics(req, res) {
    try {
        const { id } = req.params;
        const userId = req.user.id;

        const data = await getUrlAnalytics(id, userId);

        return res.status(200).json(data);
    } catch (error) {
        console.error(error);

        if (error.message === "URL not found") {
            return res.status(404).json({
                error: error.message,
            });
        }

        return res.status(500).json({
            error: "Internal server error",
        });
    }
}

module.exports = {
    dashboard,
    analytics,
};