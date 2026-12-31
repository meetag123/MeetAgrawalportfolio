const fs = require("node:fs");
const path = require("node:path");
const PDFDocument = require("pdfkit");

const outputPaths = [
  path.join(__dirname, "..", "public", "Meet-Agrawal-Resume.pdf"),
  path.join(__dirname, "..", "public", "Meet Agrawal-MERN -1.pdf"),
];
const document = new PDFDocument({
  size: "A4",
  margins: { top: 34, right: 30, bottom: 36, left: 30 },
});
outputPaths.forEach((outputPath) =>
  document.pipe(fs.createWriteStream(outputPath)),
);

const pageWidth = document.page.width;
const left = document.page.margins.left;
const right = pageWidth - document.page.margins.right;
const width = right - left;
const ink = "#111111";
const muted = "#333333";
const rule = "#777777";

function sectionHeading(label) {
  document.moveDown(0.8);
  const y = document.y;
  document
    .font("Times-Bold")
    .fontSize(11)
    .fillColor(ink)
    .text(label.toUpperCase(), left, y);
  document
    .moveTo(left, y + 15)
    .lineTo(right, y + 15)
    .lineWidth(0.6)
    .strokeColor(rule)
    .stroke();
  document.y = y + 22;
}

function bullet(text, indent = 18) {
  const textX = left + indent;
  document.font("Times-Roman").fontSize(9.5).fillColor(muted);
  document.circle(left + indent - 8, document.y + 5, 1.7).fill(ink);
  document.text(text, textX, document.y, {
    width: width - indent,
    lineGap: 1.1,
  });
  document.moveDown(0.12);
}

function experience(role, company, dates, details) {
  const y = document.y;
  document
    .font("Times-Bold")
    .fontSize(10)
    .fillColor(ink)
    .text(`${company} | ${role}`, left, y, { width: width - 125 });
  document
    .font("Times-Roman")
    .fontSize(9.5)
    .fillColor(ink)
    .text(dates, right - 120, y, { width: 120, align: "right" });
  document.y = y + 15;
  details.forEach((detail) => bullet(detail));
  document.moveDown(0.35);
}

function project(name, description, details, technologies, website) {
  document
    .font("Times-Bold")
    .fontSize(10)
    .fillColor(ink)
    .text(name, left, document.y);
  document.moveDown(0.1);
  document
    .font("Times-Roman")
    .fontSize(9.5)
    .fillColor(muted)
    .text(description, left + 8, document.y, { width: width - 8, lineGap: 1 });
  document.moveDown(0.12);
  details.forEach((detail) => bullet(detail));
  document.font("Times-Roman").fontSize(9).fillColor(muted);
  if (technologies) {
    document.text(`Technology: ${technologies}`, left + 18, document.y, {
      width: width - 18,
    });
  }
  if (website) {
    document
      .text("Website: ", left + 18, document.y, { continued: true })
      .text(new URL(website).hostname.replace("www.", ""), {
        link: website,
        underline: true,
      });
  }
  document.moveDown(0.48);
}

document
  .font("Times-Bold")
  .fontSize(20)
  .fillColor(ink)
  .text("Meet Agrawal", left, 26);
document
  .font("Times-Roman")
  .fontSize(9.5)
  .fillColor(ink)
  .text("M: +91 9016578395", left + 178, 34, { continued: true })
  .text("     Email: agrawalmeet659@gmail.com     ", { continued: true })
  .text("LinkedIn", {
    link: "https://www.linkedin.com/in/meet-agrawal-b82669258/",
    underline: true,
  });
document
  .font("Times-Roman")
  .fontSize(9.5)
  .fillColor(ink)
  .text("FULL STACK DEVELOPER  |  MOBILE APP DEVELOPER  |  ", left, 58, {
    continued: true,
  })
  .text("meetportfolio-delta.vercel.app", {
    link: "https://meetportfolio-delta.vercel.app",
    underline: true,
  });

sectionHeading("Career Objective");
document
  .font("Times-Roman")
  .fontSize(9.5)
  .fillColor(muted)
  .text(
    "Full-stack web and mobile app developer with 2+ years of experience building responsive products, backend APIs, dashboards, and cross-platform applications. Focused on reliable product delivery, clear user experiences, and practical solutions for real business workflows.",
    left + 5,
    document.y,
    { width: width - 10, lineGap: 2 },
  );

sectionHeading("Work Experience");
experience(
  "Full Stack Developer + Mobile App Developer",
  "Serviots",
  "Jan 2025 – Present",
  [
    "Develop web and mobile product features using React.js, Next.js, and React Native, from interface implementation through API integration.",
    "Build and integrate REST APIs and backend workflows with Node.js, Express, and MongoDB to support product functionality and data handling.",
    "Deliver dashboards and client-facing workflows across ServiRx and Nuvano, spanning healthcare operations and workforce coordination.",
    "Contribute across the product lifecycle, including responsive UI, workflow refinement, and deployment-oriented implementation using AWS and modern web tooling.",
  ],
);
experience("Full Stack Developer", "Infolanze", "Mar 2024 – Jan 2025", [
  "Built responsive web applications, reusable frontend components, and backend APIs for business workflows.",
  "Worked across frontend features, data handling, and deployment-ready product development.",
]);

sectionHeading("Skills");
[
  ["Web Technology", "HTML, CSS, JavaScript, TypeScript"],
  ["Frontend", "React.js, Next.js, Tailwind CSS"],
  ["Backend & Database", "Node.js, Express, REST APIs, MongoDB"],
  ["Mobile", "React Native"],
  ["Cloud & Tools", "AWS, Vercel, Git, GitHub, Postman, Figma"],
].forEach(([label, value]) => {
  document
    .font("Times-Bold")
    .fontSize(9.5)
    .fillColor(ink)
    .text(`${label}:`, left + 18, document.y, { continued: true });
  document
    .font("Times-Roman")
    .fillColor(muted)
    .text(` ${value}`, { width: width - 18 });
  document.moveDown(0.1);
});

document.addPage();
sectionHeading("Projects");
project(
  "Mangal Weds – Digital Invitation Business (Owner)",
  "My own business selling animated digital invitations for weddings, engagements, and baby showers, ordered and shared on WhatsApp.",
  [
    "Own the product end to end: design, development, client management, and delivery.",
    "Created 23 animated invitation designs, each with a live demo clients can try before ordering.",
    "Built WhatsApp replies, live countdowns, event maps, photo galleries, and background music into the invitations.",
  ],
  null,
  "https://www.mangalweds.in/",
);
project(
  "ServiRx – Pharmacy Operations Platform",
  "Healthcare SaaS focused on pharmacy operations, inventory workflows, and clear day-to-day management.",
  [
    "Contributed to operational dashboards and healthcare-focused interfaces designed to make pharmacy workflows easier to follow.",
    "Worked on inventory and process-tracking experiences to improve visibility for users managing daily operations.",
    "Delivered product features with a focus on clarity, reliability, and efficient task flows.",
  ],
  "Next.js, Node.js, MongoDB",
);
project(
  "Nuvano – Workforce Operations Platform",
  "Operations platform supporting scheduling visibility, task coordination, and team workflows.",
  [
    "Developed product-focused frontend experiences and dashboards for day-to-day workforce operations.",
    "Organized scheduling and task information to help teams coordinate activities and understand operational status.",
    "Integrated API-driven interface workflows with emphasis on usability and clear information hierarchy.",
  ],
  "React, API integration, workflow UX",
);

sectionHeading("Education and Qualifications");
document
  .font("Times-Bold")
  .fontSize(10)
  .fillColor(ink)
  .text("B.C.A", left, document.y);
document
  .font("Times-Roman")
  .fontSize(9.5)
  .fillColor(muted)
  .text(
    "JG College of Commerce (Gujarat University)",
    left + 8,
    document.y + 1,
    { continued: true },
  )
  .text("     7.75 CGPA");
document.moveDown(0.6);
document
  .font("Times-Bold")
  .fontSize(10)
  .fillColor(ink)
  .text("12th Science", left, document.y);
document
  .font("Times-Roman")
  .fontSize(9.5)
  .fillColor(muted)
  .text("Nelson", left + 8, document.y + 1, { continued: true })
  .text("     86.33%");
document.moveDown(0.6);
document
  .font("Times-Bold")
  .fontSize(10)
  .fillColor(ink)
  .text("10th", left, document.y);
document
  .font("Times-Roman")
  .fontSize(9.5)
  .fillColor(muted)
  .text("St Joseph School", left + 8, document.y + 1, { continued: true })
  .text("     70%");

document.end();
