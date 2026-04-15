import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") ?? "All";

  const assignmentsData: Record<
    string,
    Array<{ title: string; detail: string; submission: string; dDay: number }>
  > = {
    GRAPHICS: [
      {
        title: "Ray Tracing Implementation",
        detail: "Implement a basic Whitted-style ray tracer with reflection and refraction.",
        submission: "Source code (C++) and 4 rendered images.",
        dDay: 5,
      },
      {
        title: "Shader Optimization",
        detail: "Optimize a complex fragment shader to run at 60fps on mobile hardware.",
        submission: "GLSL code and performance report.",
        dDay: 12,
      },
    ],
    PHYSICS: [
      {
        title: "Fluid Solver 2D",
        detail: "Create a grid-based 2D fluid solver using Navier-Stokes equations.",
        submission: "Executable and technical documentation.",
        dDay: 3,
      },
      {
        title: "Rigid Body Collision",
        detail: "Implement impulse-based collision response for convex polyhedra.",
        submission: "Simulation video and source code.",
        dDay: 19,
      },
    ],
    MATH: [
      {
        title: "Linear Algebra Proofs",
        detail: "Prove the properties of Eigenvalues and Eigenvectors in SVD.",
        submission: "PDF document (LaTeX).",
        dDay: 7,
      },
      {
        title: "Topology Analysis",
        detail: "Analyze the manifold properties of a given 3D mesh.",
        submission: "Written report.",
        dDay: 14,
      },
    ],
  };

  const categoriesToFetch = category === "All" ? Object.keys(assignmentsData) : [category];
  const assignments: Array<{
    title: string;
    detail: string;
    submission: string;
    dDay: string;
    subject: string;
  }> = [];

  categoriesToFetch.forEach((cat) => {
    const catAssignments = assignmentsData[cat] || [];
    catAssignments.forEach((item) => {
      assignments.push({
        ...item,
        subject: cat,
        dDay: `D-${item.dDay}`,
      });
    });
  });

  return NextResponse.json(assignments);
}
