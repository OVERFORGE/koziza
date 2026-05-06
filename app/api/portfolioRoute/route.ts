import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import portfolioModel from "@/models/portfolioModel";

export async function GET(req: NextRequest) {
  try {
    await connectDB();

    const slug = req.nextUrl.searchParams.get("slug");
    if (slug) {
      const project = await portfolioModel.findOne({ slug });
      return NextResponse.json({ success: true, data: project });
    }

    const projects = await portfolioModel.find({}).sort({ date: -1 });
    
    // Group projects by categoryName for the frontend
    const groupedData: any[] = [];
    projects.forEach((proj) => {
      const existingCat = groupedData.find((g) => g.categoryName === proj.categoryName);
      if (existingCat) {
        existingCat.projectList.push(proj);
      } else {
        groupedData.push({
          categoryName: proj.categoryName,
          projectList: [proj]
        });
      }
    });

    return NextResponse.json({ success: true, data: groupedData });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Server Error" }, { status: 500 });
  }
}
