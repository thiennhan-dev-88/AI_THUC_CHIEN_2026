"use client";

import { useEffect, useMemo, useState } from "react";
import {
  MemberDetailResponseSchema,
  MemberListResponseSchema,
  type MemberDetail,
  type MemberSummary,
  type Role,
} from "@/contracts/member.schema";
import { teamProject } from "@/data/team-project";

const filters: Array<{ label: string; value: Role | "ALL" }> = [
  { label: "Tất cả", value: "ALL" },
  { label: "PM", value: "PM" },
  { label: "BA", value: "BA" },
  { label: "FE", value: "FE" },
  { label: "BE", value: "BE" },
];

export default function HomePage() {
  const [role, setRole] = useState<Role | "ALL">("ALL");
  const [members, setMembers] = useState<MemberSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState<MemberDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);

  async function loadMembers(nextRole = role) {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`/api/members?role=${nextRole}`, { cache: "no-store" });
      if (!response.ok) throw new Error("Không thể tải danh sách thành viên.");
      const data = MemberListResponseSchema.parse(await response.json());
      setMembers(data.members);
    } catch {
      setError("Danh sách chưa tải được. Bạn kiểm tra kết nối rồi thử lại nhé.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadMembers("ALL");
  }, []);

  async function chooseRole(nextRole: Role | "ALL") {
    setRole(nextRole);
    await loadMembers(nextRole);
  }

  async function openMember(id: string) {
    setDetailLoading(true);
    try {
      const response = await fetch(`/api/members/${id}`, { cache: "no-store" });
      if (!response.ok) throw new Error("Không thể tải hồ sơ.");
      const data = MemberDetailResponseSchema.parse(await response.json());
      setSelected(data.member);
    } catch {
      setError("Hồ sơ chưa tải được. Vui lòng thử lại.");
    } finally {
      setDetailLoading(false);
    }
  }

  const countLabel = useMemo(() => `${members.length} thành viên`, [members.length]);

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#top">
          <span className="brand-mark">A</span> AI THỰC CHIẾN
        </a>
        <a className="nav-link" href="#team">
          Đội ngũ <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-content">
          <p className="eyebrow">
            <span className="eyebrow-dot" /> PRODUCT · DESIGN · ENGINEERING
          </p>
          <h1>
            Ý tưởng tốt.
            <br />
            <span>Sản phẩm có ích.</span>
          </h1>
          <p className="hero-copy">
            Chúng tôi là đội ngũ đa chức năng cùng biến bài toán thực tế thành trải nghiệm số rõ ràng, hữu ích và sẵn sàng phát triển.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#team">
              Khám phá đội ngũ <span aria-hidden="true">↓</span>
            </a>
            <span className="hero-note">4 vai trò · Một mục tiêu chung</span>
          </div>
        </div>
        <div className="hero-aside">
          <span className="aside-label">CÙNG NHAU TẠO NÊN</span>
          <div className="orbit">
            <span className="orbit-center">
              TEAM
              <br />
              2026
            </span>
            <span className="orbit-chip chip-pm">PM</span>
            <span className="orbit-chip chip-ba">BA</span>
            <span className="orbit-chip chip-fe">FE</span>
            <span className="orbit-chip chip-be">BE</span>
          </div>
        </div>
        <div className="hero-bottom">
          <span>THỰC TẾ · TẬN TÂM · CÙNG TIẾN</span>
          <span>01 / 04 — TEAM INTRODUCTION</span>
        </div>
      </section>

      <section className="team-section" id="team">
        <div className="section-heading">
          <div>
            <p className="eyebrow eyebrow-dark">NHỮNG NGƯỜI ĐỨNG SAU SẢN PHẨM</p>
            <h2>
              Đội ngũ <span>của chúng tôi</span>
            </h2>
          </div>
          <p className="section-copy">
            Mỗi góc nhìn một thế mạnh.
            <br />
            Cùng làm nên giải pháp trọn vẹn.
          </p>
        </div>

        <div className="toolbar">
          <div className="filters" role="group" aria-label="Lọc thành viên theo vai trò">
            {filters.map((filter) => (
              <button
                key={filter.value}
                className={`filter ${role === filter.value ? "active" : ""}`}
                onClick={() => void chooseRole(filter.value)}
                aria-pressed={role === filter.value}
              >
                {filter.label}
              </button>
            ))}
          </div>
          <span className="count">{countLabel}</span>
        </div>

        {error && (
          <div className="error-box" role="alert">
            <span>{error}</span>
            <button onClick={() => void loadMembers()}>Thử lại ↻</button>
          </div>
        )}

        <div className="member-grid" aria-busy={loading}>
          {loading
            ? Array.from({ length: 4 }).map((_, index) => (
                <div className="skeleton-card" key={index}>
                  <div className="skeleton skeleton-avatar" />
                  <div className="skeleton skeleton-line" />
                  <div className="skeleton skeleton-short" />
                  <div className="skeleton skeleton-line" />
                </div>
              ))
            : members.map((member, index) => (
                <article
                  className="member-card"
                  key={member.id}
                  style={{ animationDelay: `${index * 70}ms` }}
                >
                  <div className={`avatar avatar-${member.role}`}>
                    <span>{member.role}</span>
                    <span className="avatar-spark" aria-hidden="true">
                      ✳
                    </span>
                  </div>
                  <div className="member-meta">
                    <span className={`role-pill role-${member.role}`}>{member.role}</span>
                    <span className="member-index">0{index + 1}</span>
                  </div>
                  <h3>{member.name}</h3>
                  <p className="member-bio">{member.shortBio}</p>
                  <div className="skill-list">
                    {member.skills.map((skill) => (
                      <span className="skill" key={skill}>
                        {skill}
                      </span>
                    ))}
                  </div>
                  <button
                    className="detail-link"
                    onClick={() => void openMember(member.id)}
                    disabled={detailLoading}
                  >
                    Xem hồ sơ <span aria-hidden="true">↗</span>
                  </button>
                </article>
              ))}
        </div>

        <div className="team-footer">
          <span>THIẾT KẾ TỐT BẮT ĐẦU TỪ LẮNG NGHE.</span>
          <span>
            SCROLL TO EXPLORE <span aria-hidden="true">↓</span>
          </span>
        </div>
      </section>

      <section className="project-section" id="projects">
        <div className="project-heading">
          <div>
            <p className="eyebrow eyebrow-dark">01 — DỰ ÁN TIÊU BIỂU CỦA TEAM</p>
            <h2>
              Một bài toán.
              <br />
              <span>Bốn góc nhìn.</span>
            </h2>
          </div>
          <span className="project-code">PROJECT / 2026</span>
        </div>
        <article className="team-project">
          <div className="project-art" aria-hidden="true">
            <span className="project-art-main">
              AI<span>×</span>TEAM
            </span>
            <span className="project-art-orbit orbit-one" />
            <span className="project-art-orbit orbit-two" />
            <span className="project-art-tag">MVP</span>
          </div>
          <div className="team-project-body">
            <p className="eyebrow eyebrow-dark">{teamProject.category}</p>
            <h3>{teamProject.name}</h3>
            <p className="team-project-description">{teamProject.description}</p>
            <div className="project-scope">
              {teamProject.scope.map((item) => (
                <span className="skill" key={item}>
                  {item}
                </span>
              ))}
            </div>
            <div className="project-roles">
              {teamProject.roles.map((item) => (
                <div className="project-role" key={item.role}>
                  <span className={`role-pill role-${item.role}`}>{item.role}</span>
                  <span>{item.contribution}</span>
                </div>
              ))}
            </div>
            <p className="sample-note">
              Dữ liệu minh họa theo backlog; nội dung sẽ được thay bằng thông tin dự án đã duyệt.
            </p>
          </div>
        </article>
      </section>

      <section className="contact-section" id="contact">
        <div>
          <p className="eyebrow">KẾT NỐI VỚI ĐỘI NGŨ</p>
          <h2>
            Cùng tạo nên
            <br />
            <span>điều có ích.</span>
          </h2>
        </div>
        <a className="contact-email" href="mailto:thien.nhan.tran.0808@gmail.com">
          thien.nhan.tran.0808@gmail.com <span aria-hidden="true">↗</span>
        </a>
      </section>

      <footer className="footer">
        <a className="brand" href="#top">
          <span className="brand-mark">A</span> AI THỰC CHIẾN
        </a>
        <span>Website profile giới thiệu team · Dữ liệu hồ sơ đang ở dạng minh họa.</span>
        <a href="#contact" className="back-top">
          Liên hệ ↗
        </a>
      </footer>

      {detailLoading && (
        <div className="toast" role="status">
          Đang tải hồ sơ…
        </div>
      )}

      {selected && (
        <div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelected(null);
          }}
        >
          <section
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <button
              className="modal-close"
              onClick={() => setSelected(null)}
              aria-label="Đóng hồ sơ"
            >
              ×
            </button>
            <span className={`role-pill role-${selected.role}`}>{selected.role}</span>
            <p className="eyebrow eyebrow-dark">THÀNH VIÊN ĐỘI NGŨ</p>
            <h2 id="modal-title">{selected.name}</h2>
            <p className="modal-bio">{selected.shortBio}</p>
            <div className="modal-columns">
              <div>
                <h3>Kinh nghiệm</h3>
                <ul>
                  {selected.experience.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>Dự án tiêu biểu</h3>
                {selected.featuredProjects.map((project) => (
                  <div className="project" key={project.name}>
                    <strong>{project.name}</strong>
                    <p>{project.description}</p>
                    {project.url && (
                      <a href={project.url} target="_blank" rel="noreferrer">
                        Xem dự án ↗
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div className="contact-row">
              {selected.contacts.email && (
                <a href={`mailto:${selected.contacts.email}`}>Email ↗</a>
              )}
              {selected.contacts.linkedin && (
                <a href={selected.contacts.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn ↗
                </a>
              )}
              {selected.contacts.github && (
                <a href={selected.contacts.github} target="_blank" rel="noreferrer">
                  GitHub ↗
                </a>
              )}
              {!selected.contacts.email &&
                !selected.contacts.linkedin &&
                !selected.contacts.github && (
                  <span>Thông tin liên hệ đang chờ nhóm cập nhật.</span>
                )}
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
