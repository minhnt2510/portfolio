import type { FormEvent, HTMLInputTypeAttribute, ReactNode } from "react";
import { useState } from "react";
import {
  FolderGit2,
  Globe,
  Link2,
  Mail,
  MapPin,
  MessageSquareText,
  Phone,
} from "lucide-react";
import type { ProfileData } from "@/data/profile";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import { MagneticCard } from "@/components/Effects";

type ContactProps = {
  id: string;
  profile: ProfileData;
};

export function Contact({ id, profile }: ContactProps) {
  const [status, setStatus] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus(
      "Form đang ở chế độ UI-only. Bạn có thể kết nối API/email service sau để nhận liên hệ thật.",
    );
  };

  return (
    <section id={id} className="section-pad pb-24">
      <div className="section-wrap space-y-10">
        <Reveal>
          <SectionTitle
            eyebrow="Contact"
            title="Kết nối với mình"
            description="Nếu bạn muốn trao đổi về project, công nghệ hoặc collaboration, cứ nhắn mình qua các kênh bên dưới."
          />
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <ContactCard
              icon={<Phone className="size-4" />}
              title="Số điện thoại"
              content={profile.phone}
              link={`tel:${profile.phone.replace(/\s/g, "")}`}
            />
            <ContactCard
              icon={<Mail className="size-4" />}
              title="Email"
              content={profile.email}
              link={`mailto:${profile.email}`}
            />
            <ContactCard
              icon={<FolderGit2 className="size-4" />}
              title="GitHub"
              content="github.com/minhnt2510"
              link={profile.github}
            />
            <ContactCard
              icon={<Link2 className="size-4" />}
              title="LinkedIn"
              content="linkedin.com/in/1000kgminh"
              link={profile.linkedin}
            />
            <ContactCard
              icon={<Globe className="size-4" />}
              title="Portfolio"
              content="tanminh.pages.dev"
              link={profile.portfolio}
            />
            <ContactCard
              icon={<MapPin className="size-4" />}
              title="Location"
              content={profile.location}
              link={`https://maps.google.com/?q=${encodeURIComponent(profile.location)}`}
            />
          </Reveal>

          <Reveal delay={0.08}>
            <MagneticCard className="glass rounded-3xl p-6 md:p-7">
              <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="grid gap-4 md:grid-cols-2">
                <FormField
                  label="Tên của bạn"
                  name="name"
                  placeholder="Nguyễn Văn A"
                />
                <FormField
                  label="Email"
                  name="email"
                  type="email"
                  placeholder="name@example.com"
                />
              </div>
              <FormField
                label="Chủ đề"
                name="subject"
                placeholder="Chủ đề trao đổi"
              />
              <label className="block space-y-2">
                <span className="text-sm font-medium text-[var(--text-primary)]">
                  Nội dung
                </span>
                <textarea
                  name="message"
                  rows={5}
                  placeholder="Bạn muốn trao đổi điều gì?"
                  className="w-full rounded-xl border border-[var(--surface-border)] bg-[var(--surface-muted)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--accent)]"
                />
              </label>
              <button
                type="submit"
                className="btn-primary inline-flex items-center gap-2"
              >
                <MessageSquareText className="size-4" />
                Gửi tin nhắn
              </button>
              {status && (
                <p className="text-xs leading-relaxed text-[var(--text-dim)]">
                  {status}
                </p>
              )}
            </form>
            </MagneticCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ContactCard({
  icon,
  title,
  content,
  link,
}: {
  icon: ReactNode;
  title: string;
  content: string;
  link: string;
}) {
  return (
    <MagneticCard className="glass h-full rounded-2xl">
      <a
        href={link}
        target={link.startsWith("http") ? "_blank" : undefined}
        rel={link.startsWith("http") ? "noreferrer" : undefined}
        className="block h-full p-5 transition hover:-translate-y-0.5 rounded-[inherit]"
      >
        <div className="inline-flex size-9 items-center justify-center rounded-xl border border-[var(--surface-border)] bg-[var(--surface-muted)] text-[var(--accent)]">
        {icon}
      </div>
      <p className="mt-4 text-xs uppercase tracking-[0.12em] text-[var(--text-dim)]">
        {title}
      </p>
      <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
        {content}
      </p>
      </a>
    </MagneticCard>
  );
}

function FormField({
  label,
  name,
  placeholder,
  type = "text",
}: {
  label: string;
  name: string;
  placeholder: string;
  type?: HTMLInputTypeAttribute;
}) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-medium text-[var(--text-primary)]">
        {label}
      </span>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        className="w-full rounded-xl border border-[var(--surface-border)] bg-[var(--surface-muted)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--accent)]"
      />
    </label>
  );
}
