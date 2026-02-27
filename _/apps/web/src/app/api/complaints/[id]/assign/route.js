import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

// Assign complaint to maintenance staff
export async function POST(request, { params }) {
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

    const { id } = params;
    const body = await request.json();
    const { assignedTo } = body;

    if (!assignedTo) {
      return Response.json(
        { error: "Missing assignedTo field" },
        { status: 400 },
      );
    }

    // Check if assignment already exists
    const existingAssignment = await sql`
      SELECT id FROM assignments WHERE complaint_id = ${id}
    `;

    if (existingAssignment.length > 0) {
      // Update existing assignment
      await sql`
        UPDATE assignments
        SET assigned_to = ${assignedTo}, assigned_at = CURRENT_TIMESTAMP
        WHERE complaint_id = ${id}
      `;
    } else {
      // Create new assignment
      await sql`
        INSERT INTO assignments (complaint_id, assigned_to)
        VALUES (${id}, ${assignedTo})
      `;
    }

    // Update complaint status to in_progress
    await sql`
      UPDATE complaints
      SET status = 'in_progress', updated_at = CURRENT_TIMESTAMP
      WHERE id = ${id}
    `;

    return Response.json({ success: true });
  } catch (error) {
    console.error("Error assigning complaint:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
