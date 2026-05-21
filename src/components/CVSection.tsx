import type { MouseEvent } from "react";
import { Download, Eye, FileText } from "lucide-react";
import type { ProfileData } from "@/data/profile";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";

type CVSectionProps = {
  id: string;
  profile: ProfileData;
};

export function CVSection({ id, profile }: CVSectionProps) {
  const handleCVAction = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!profile.cvReady) {
      event.preventDefault();
      window.alert(
        "CV đang được cập nhật. Hãy thêm file PDF vào /public/cv rồi bật cvReady trong data/profile.ts."
      );
    }
  };

  return (
    <section id={id} className="section-pad">
      <div className="section-wrap">
        <Reveal className="glass rounded-3xl p-6 md:p-8">
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <SectionTitle
                eyebrow="CV"
                title="CV gọn gàng để chia sẻ khi cần"
                description="Section này không đặt nặng tuyển dụng, chỉ giữ một điểm truy cập nhanh để bạn chủ động chia sẻ khi cần."
              />
              <p className="mt-4 text-sm text-[var(--text-dim)]">
                Ghi chú: đặt file tại{" "}
                <code className="rounded bg-[var(--surface-muted)] px-1 py-0.5">
                  /public/cv/tan-minh-nguyen-cv.pdf
                </code>{" "}
                rồi đổi <code>cvReady</code> thành <code>true</code>.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={profile.cvPath}
                onClick={handleCVAction}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary inline-flex items-center gap-2"
              >
                <Eye className="size-4" /> Xem CV
              </a>
              <a
                href={profile.cvPath}
                onClick={handleCVAction}
                download
                className="btn-primary inline-flex items-center gap-2"
              >
                <Download className="size-4" /> Tải CV
              </a>
              <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-[var(--surface-border)] px-3 py-1 text-xs text-[var(--text-dim)]">
                <FileText className="size-3" />
                {profile.cvReady ? "CV đã sẵn sàng" : "CV placeholder"}
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
