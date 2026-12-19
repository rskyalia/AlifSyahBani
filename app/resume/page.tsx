import { Download } from "lucide-react";
import PageFrame from "@/components/PageFrame";

const pdf = "/resume/alif'sresume.pdf";

export const metadata = { title: "Resume" };

export default function ResumePage() {
  return (
    <PageFrame scene="atlas">
      <main className="resume-page shell">
        <div className="resume-intro">
          <p className="section-label">Muhammad Alif Sya&apos;bani</p>
          <h1 className="section-title">Resume</h1>
          <div className="resume-actions">
            <a className="btn-3d" href={pdf} target="_blank" rel="noopener noreferrer">
              Open PDF
            </a>
            <a className="btn-secondary" href={pdf} download="Alif-Syabani-Resume.pdf">
              <Download size={17} /> Download
            </a>
          </div>
        </div>
        <object
          data={pdf + "#view=FitH"}
          type="application/pdf"
          aria-label="Resume preview"
          className="resume-preview"
        >
          <p>Preview unavailable. <a href={pdf}>View the PDF directly</a>.</p>
        </object>
      </main>
    </PageFrame>
  );
}
