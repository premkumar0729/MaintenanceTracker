import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

// Get a single complaint
export async function GET(request, { params }) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = params;

    const result = await sql`
      SELECT c.*, u.name as created_by_name, u.email as created_by_email,
             a.assigned_to, a.remarks, a.completed_at,
             m.name as assigned_to_name
      FROM complaints c
      LEFT JOIN auth_users u ON c.created_by = u.id
      LEFT JOIN assignments a ON c.id = a.complaint_id
      LEFT JOIN auth_users m ON a.assigned_to = m.id
      WHERE c.id = ${id}
    `;

    if (result.length === 0) {
      return Response.json({ error: "Complaint not found" }, { status: 404 });
    }

    return Response.json({ complaint: result[0] });
  } catch (error) {
    console.error("Error fetching complaint:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

// Update complaint status
export async function PUT(request, { params }) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = params;
    const body = await request.json();
    const { status, remarks } = body;

    // Update complaint status
    if (status) {
      await sql`
        UPDATE complaints
        SET status = ${status}, updated_at = CURRENT_TIMESTAMP
        WHERE id = ${id}
      `;
    }

    // Update assignment remarks if provided
    if (remarks !== undefined) {
      await sql`
        UPDATE assignments
        SET remarks = ${remarks}
        WHERE complaint_id = ${id}
      `;
    }

    // If status is completed, update completed_at
    if (status === "completed") {
      await sql`
        UPDATE assignments
        SET completed_at = CURRENT_TIMESTAMP
        WHERE complaint_id = ${id}
      `;
    }

    const result = await sql`
      SELECT c.*, u.name as created_by_name,
             a.assigned_to, a.remarks, a.completed_at,
             m.name as assigned_to_name
      FROM complaints c
      LEFT JOIN auth_users u ON c.created_by = u.id
      LEFT JOIN assignments a ON c.id = a.complaint_id
      LEFT JOIN auth_users m ON a.assigned_to = m.id
      WHERE c.id = ${id}
    `;

    return Response.json({ complaint: result[0] });
  } catch (error) {
    console.error("Error updating complaint:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
