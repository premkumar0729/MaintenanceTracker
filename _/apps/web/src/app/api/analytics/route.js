import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

// Get analytics data
export async function GET(request) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Check if user is admin
    const userResult =
      await sql`SELECT role FROM auth_users WHERE id = ${session.user.id}`;
    if (userResult[0]?.role !== "admin") {
      return Response.json(
        { error: "Forbidden - Admin only" },
        { status: 403 },
      );
    }

    // Get total counts by status
    const statusCounts = await sql`
      SELECT status, COUNT(*) as count
      FROM complaints
      GROUP BY status
    `;

    // Get total counts by priority
    const priorityCounts = await sql`
      SELECT priority, COUNT(*) as count
      FROM complaints
      GROUP BY priority
    `;

    // Get total counts by type
    const typeCounts = await sql`
      SELECT type, COUNT(*) as count
      FROM complaints
      GROUP BY type
    `;

    // Get complaints over time (last 30 days)
    const complaintsOverTime = await sql`
      SELECT DATE(created_at) as date, COUNT(*) as count
      FROM complaints
      WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'
      GROUP BY DATE(created_at)
      ORDER BY date
    `;

    // Get total counts
    const totalComplaints = await sql`SELECT COUNT(*) as count FROM complaints`;
    const pendingComplaints =
      await sql`SELECT COUNT(*) as count FROM complaints WHERE status = 'pending'`;
    const inProgressComplaints =
      await sql`SELECT COUNT(*) as count FROM complaints WHERE status = 'in_progress'`;
    const completedComplaints =
      await sql`SELECT COUNT(*) as count FROM complaints WHERE status = 'completed'`;

    return Response.json({
      statusCounts,
      priorityCounts,
      typeCounts,
      complaintsOverTime,
      totals: {
        total: totalComplaints[0]?.count || 0,
        pending: pendingComplaints[0]?.count || 0,
        inProgress: inProgressComplaints[0]?.count || 0,
        completed: completedComplaints[0]?.count || 0,
      },
    });
  } catch (error) {
    console.error("Error fetching analytics:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
