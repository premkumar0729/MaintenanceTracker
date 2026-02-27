import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

// Create a new complaint
export async function POST(request) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { title, type, priority, description, location } = body;

    if (!title || !type || !priority || !description || !location) {
      return Response.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    const result = await sql`
      INSERT INTO complaints (title, type, priority, description, location, created_by)
      VALUES (${title}, ${type}, ${priority}, ${description}, ${location}, ${session.user.id})
      RETURNING *
    `;

    return Response.json({ complaint: result[0] });
  } catch (error) {
    console.error("Error creating complaint:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

// Get all complaints (with filters)
export async function GET(request) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");
    const priority = searchParams.get("priority");
    const userId = searchParams.get("userId");

    // Get user role
    const userResult =
      await sql`SELECT role FROM auth_users WHERE id = ${session.user.id}`;
    const userRole = userResult[0]?.role;

    let complaints;

    if (userRole === "admin") {
      // Admin sees all complaints
      let query = `
        SELECT c.*, u.name as created_by_name, u.email as created_by_email,
               a.assigned_to, a.remarks, a.completed_at,
               m.name as assigned_to_name
        FROM complaints c
        LEFT JOIN auth_users u ON c.created_by = u.id
        LEFT JOIN assignments a ON c.id = a.complaint_id
        LEFT JOIN auth_users m ON a.assigned_to = m.id
        WHERE 1=1
      `;
      const params = [];
      let paramCount = 1;

      if (status) {
        query += ` AND c.status = $${paramCount}`;
        params.push(status);
        paramCount++;
      }
      if (priority) {
        query += ` AND c.priority = $${paramCount}`;
        params.push(priority);
        paramCount++;
      }

      query += ` ORDER BY c.created_at DESC`;
      complaints = await sql(query, params);
    } else if (userRole === "maintenance") {
      // Maintenance staff sees assigned complaints
      complaints = await sql`
        SELECT c.*, u.name as created_by_name, u.email as created_by_email,
               a.assigned_to, a.remarks, a.completed_at, a.id as assignment_id
        FROM complaints c
        LEFT JOIN auth_users u ON c.created_by = u.id
        LEFT JOIN assignments a ON c.id = a.complaint_id
        WHERE a.assigned_to = ${session.user.id}
        ORDER BY c.created_at DESC
      `;
    } else {
      // Employees see only their complaints
      complaints = await sql`
        SELECT c.*, u.name as created_by_name, u.email as created_by_email,
               a.assigned_to, a.remarks, a.completed_at,
               m.name as assigned_to_name
        FROM complaints c
        LEFT JOIN auth_users u ON c.created_by = u.id
        LEFT JOIN assignments a ON c.id = a.complaint_id
        LEFT JOIN auth_users m ON a.assigned_to = m.id
        WHERE c.created_by = ${session.user.id}
        ORDER BY c.created_at DESC
      `;
    }

    return Response.json({ complaints });
  } catch (error) {
    console.error("Error fetching complaints:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
