import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

// Update employee details (admin only)
export async function PUT(request, { params }) {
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
    const {
      name,
      email,
      employee_id,
      department,
      contact_number,
      specialization,
      status,
    } = body;

    const setClauses = [];
    const values = [];
    let paramCount = 1;

    if (name) {
      setClauses.push(`name = $${paramCount}`);
      values.push(name);
      paramCount++;
    }

    if (email) {
      setClauses.push(`email = $${paramCount}`);
      values.push(email);
      paramCount++;
    }

    if (employee_id) {
      setClauses.push(`employee_id = $${paramCount}`);
      values.push(employee_id);
      paramCount++;
    }

    if (department) {
      setClauses.push(`department = $${paramCount}`);
      values.push(department);
      paramCount++;
    }

    if (contact_number !== undefined) {
      setClauses.push(`contact_number = $${paramCount}`);
      values.push(contact_number);
      paramCount++;
    }

    if (specialization !== undefined) {
      setClauses.push(`specialization = $${paramCount}`);
      values.push(specialization);
      paramCount++;
    }

    if (status) {
      setClauses.push(`status = $${paramCount}`);
      values.push(status);
      paramCount++;
    }

    if (setClauses.length === 0) {
      return Response.json({ error: "No fields to update" }, { status: 400 });
    }

    const query = `
      UPDATE auth_users
      SET ${setClauses.join(", ")}
      WHERE id = $${paramCount}
      RETURNING id, name, email, role, department, employee_id, 
                contact_number, specialization, status
    `;

    const result = await sql(query, [...values, id]);

    if (result.length === 0) {
      return Response.json({ error: "Employee not found" }, { status: 404 });
    }

    return Response.json({ user: result[0] });
  } catch (error) {
    console.error("Error updating employee:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

// Delete/Deactivate employee (admin only)
export async function DELETE(request, { params }) {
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

    // Deactivate instead of deleting to preserve history
    await sql`
      UPDATE auth_users
      SET status = 'inactive'
      WHERE id = ${id}
    `;

    return Response.json({ success: true });
  } catch (error) {
    console.error("Error deactivating employee:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
