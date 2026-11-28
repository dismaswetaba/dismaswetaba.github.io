"use strict";

(function () {
    const CV_FILE_NAME = "Dismas_Wetaba_CV.pdf";

    const PAGE = { width: 210, height: 297, margin: 18 };
    const CONTENT_WIDTH = PAGE.width - PAGE.margin * 2;
    const PT_TO_MM = 0.3528;
    const LINE_FACTOR = 1.35;

    const DARK = [30, 30, 30];
    const ACCENT = [16, 42, 67];   // matches your #102a43 theme colour
    const MUTED = [90, 90, 90];

    function buildCV() {
        const { jsPDF } = window.jspdf;
        const data = window.portfolioData;
        const profile = data.profile;

        const doc = new jsPDF({ unit: "mm", format: "a4" });
        doc.setLineHeightFactor(LINE_FACTOR);
        doc.setProperties({ title: profile.name + " - CV", author: profile.name });

        let y = PAGE.margin;

        function lineHeight(size) {
            return size * PT_TO_MM * LINE_FACTOR;
        }

        function ensureSpace(height) {
            if (y + height > PAGE.height - PAGE.margin) {
                doc.addPage();
                y = PAGE.margin;
            }
        }

        function setFont(size, style, color) {
            doc.setFont("helvetica", style);
            doc.setFontSize(size);
            doc.setTextColor(color[0], color[1], color[2]);
        }

        // Wrapped paragraph
        function paragraph(str, options) {
            const o = Object.assign(
                { size: 10, style: "normal", color: DARK, x: PAGE.margin, width: CONTENT_WIDTH, gap: 1.5 },
                options
            );
            setFont(o.size, o.style, o.color);
            const lines = doc.splitTextToSize(str, o.width);
            ensureSpace(lines.length * lineHeight(o.size));
            doc.text(lines, o.x, y + o.size * PT_TO_MM);
            y += lines.length * lineHeight(o.size) + o.gap;
        }

        // Left text and right-aligned text on one line
        function row(left, right, size, leftStyle) {
            setFont(size, leftStyle, DARK);
            ensureSpace(lineHeight(size));
            doc.text(left, PAGE.margin, y + size * PT_TO_MM);
            if (right) {
                setFont(size - 1, "normal", MUTED);
                doc.text(right, PAGE.width - PAGE.margin, y + size * PT_TO_MM, { align: "right" });
            }
            y += lineHeight(size);
        }

        function sectionHeading(title) {
            ensureSpace(14);
            y += 3;
            setFont(11, "bold", ACCENT);
            doc.text(title.toUpperCase(), PAGE.margin, y + 11 * PT_TO_MM);
            y += lineHeight(11) + 0.5;
            doc.setDrawColor(ACCENT[0], ACCENT[1], ACCENT[2]);
            doc.setLineWidth(0.4);
            doc.line(PAGE.margin, y, PAGE.width - PAGE.margin, y);
            y += 2.5;
        }

        // Clickable links on one line, separated by " | "
        function linkLine(items, size) {
            setFont(size, "normal", MUTED);
            ensureSpace(lineHeight(size));

            const separator = "  |  ";
            const totalWidth = items.reduce((sum, item, index) => {
                return sum + doc.getTextWidth(item.label) + (index ? doc.getTextWidth(separator) : 0);
            }, 0);

            let x = (PAGE.width - totalWidth) / 2;   // centred
            const baseline = y + size * PT_TO_MM;

            items.forEach((item, index) => {
                if (index) {
                    doc.setTextColor(MUTED[0], MUTED[1], MUTED[2]);
                    doc.text(separator, x, baseline);
                    x += doc.getTextWidth(separator);
                }
                doc.setTextColor(ACCENT[0], ACCENT[1], ACCENT[2]);
                doc.textWithLink(item.label, x, baseline, { url: item.url });
                x += doc.getTextWidth(item.label);
            });

            y += lineHeight(size) + 1;
        }

        /* ---------- HEADER ---------- */
        setFont(22, "bold", ACCENT);
        doc.text(profile.name, PAGE.width / 2, y + 22 * PT_TO_MM, { align: "center" });
        y += lineHeight(22);

        paragraph(profile.title, { size: 11, color: MUTED, x: PAGE.margin, gap: 1 });
        // Re-centre the title line
        y -= lineHeight(11) + 1;
        setFont(11, "normal", MUTED);
        doc.setFillColor(255, 255, 255);
        doc.rect(PAGE.margin, y, CONTENT_WIDTH, lineHeight(11), "F");
        doc.text(profile.title, PAGE.width / 2, y + 11 * PT_TO_MM, { align: "center" });
        y += lineHeight(11) + 1;

        setFont(10, "normal", MUTED);
        const contact = [profile.location, profile.phone].join("  |  ");
        doc.text(contact, PAGE.width / 2, y + 10 * PT_TO_MM, { align: "center" });
        y += lineHeight(10) + 1;

        linkLine(
            [
                { label: profile.email, url: "mailto:" + profile.email },
                { label: "GitHub: dismaswetaba", url: profile.github },
                { label: "LinkedIn", url: profile.linkedin }
            ],
            10
        );

        /* ---------- PROFILE ---------- */
        sectionHeading("Professional Profile");
        paragraph(profile.cvSummary);

        /* ---------- EDUCATION ---------- */
        sectionHeading("Education");
        data.education.forEach((entry) => {
            row(entry.institution, entry.period, 10.5, "bold");
            paragraph(entry.qualification, { style: "italic", gap: 0.3 });
            paragraph(entry.detail, { color: MUTED, gap: 2.5 });
        });

        /* ---------- TECHNICAL SKILLS ---------- */
        sectionHeading("Technical Skills");
        const labelWidth = 42;
        data.skills.forEach((group) => {
            setFont(10, "bold", DARK);
            const lines = doc.splitTextToSize(group.items.join(", "), CONTENT_WIDTH - labelWidth);
            ensureSpace(lines.length * lineHeight(10));

            doc.text(group.category, PAGE.margin, y + 10 * PT_TO_MM);
            setFont(10, "normal", DARK);
            doc.text(lines, PAGE.margin + labelWidth, y + 10 * PT_TO_MM);
            y += lines.length * lineHeight(10) + 1.2;
        });

        /* ---------- PROJECTS ---------- */
        sectionHeading("Projects");
        data.projects
            .filter((project) => project.cv)
            .forEach((project) => {
                row(project.name, project.type, 10.5, "bold");
                paragraph(project.cvSummary, { gap: 0.3 });
                paragraph("Technologies: " + project.technologies.join(", "), {
                    size: 9, color: MUTED, gap: 0.3
                });

                setFont(9, "normal", ACCENT);
                ensureSpace(lineHeight(9));
                doc.textWithLink(project.link, PAGE.margin, y + 9 * PT_TO_MM, { url: project.link });
                y += lineHeight(9) + 2.5;
            });

        /* ---------- REFEREES ---------- */
        sectionHeading("Referees");
        paragraph("Available on request.");

        doc.save(CV_FILE_NAME);
    }

    // Fallback: download the static PDF if generation is not possible
    function downloadStaticFile(url) {
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = CV_FILE_NAME;
        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
    }

    function initCVDownload() {
        const links = document.querySelectorAll('a[href$="' + CV_FILE_NAME + '"]');

        links.forEach((link) => {
            link.addEventListener("click", (event) => {
                // If the library or data is missing, let the normal download happen
                if (!window.jspdf || !window.portfolioData) return;

                event.preventDefault();

                try {
                    buildCV();
                } catch (error) {
                    console.error("CV generation failed:", error);
                    downloadStaticFile(link.href);
                }
            });
        });
    }

    initCVDownload();
})();