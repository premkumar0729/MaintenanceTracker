import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

// Get user profile with role
export async function GET() {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const result = await sql`
      SELECT id, name, email, role, department
      FROM auth_users
      WHERE id = ${session.user.id}
    `;

    if (result.length === 0) {
      return Response.json({ error: "User not found" }, { status: 404 });
    }

    return Response.json({ user: result[0] });
  } catch (error) {
    console.error("Error fetching profile:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

// Update user profile
export async function PUT(request) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { role, department } = body;

    const setClauses = [];
    const values = [];
    let paramCount = 1;

    if (role) {
      setClauses.push(`role = $${paramCount}`);
      values.push(role);
      paramCount++;
    }

    if (department) {
      setClauses.push(`department = $${paramCount}`);
      values.push(department);
      paramCount++;
    }

    if (setClauses.length === 0) {
      return Response.json({ error: "No fields to update" }, { status: 400 });
    }

    const query = `
      UPDATE auth_users
      SET ${setClauses.join(", ")}
      WHERE id = $${paramCount}
      RETURNING id, name, email, role, department
    `;

    const result = await sql(query, [...values, session.user.id]);

    return Response.json({ user: result[0] });
  } catch (error) {
    console.error("Error updating profile:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
