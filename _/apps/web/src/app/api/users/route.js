import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

// Get all users (for admin)
export async function GET(request) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const role = searchParams.get("role");

    let users;
    if (role) {
      users = await sql`
        SELECT id, name, email, role, department, employee_id, 
               contact_number, specialization, status
        FROM auth_users
        WHERE role = ${role}
        ORDER BY name
      `;
    } else {
      users = await sql`
        SELECT id, name, email, role, department, employee_id, 
               contact_number, specialization, status
        FROM auth_users
        ORDER BY name
      `;
    }

    return Response.json({ users });
  } catch (error) {
    console.error("Error fetching users:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

// Create new maintenance employee (admin only)
export async function POST(request) {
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

    const body = await request.json();
    const {
      name,
      email,
      employee_id,
      department,
      contact_number,
      specialization,
    } = body;

    if (!name || !email || !employee_id) {
      return Response.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    // Check if email or employee_id already exists
    const existing = await sql`
      SELECT id FROM auth_users 
      WHERE email = ${email} OR employee_id = ${employee_id}
    `;

    if (existing.length > 0) {
      return Response.json(
        { error: "Email or Employee ID already exists" },
        { status: 400 },
      );
    }

    // Create user with maintenance role
    const result = await sql`
      INSERT INTO auth_users (
        name, email, role, department, employee_id, 
        contact_number, specialization, status
      )
      VALUES (
        ${name}, ${email}, 'maintenance', ${department || null}, 
        ${employee_id}, ${contact_number || null}, 
        ${specialization || null}, 'active'
      )
      RETURNING id, name, email, role, department, employee_id, 
                contact_number, specialization, status
    `;

    return Response.json({ user: result[0] });
  } catch (error) {
    console.error("Error creating employee:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
