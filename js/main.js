(function () {
  "use strict";

  const site = window.SITE;
  const main = document.getElementById("conteudo");

  if (!site || !main) {
    return;
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function el(tag, options) {
    const node = document.createElement(tag);
    const opts = options || {};
    if (opts.className) node.className = opts.className;
    if (opts.text != null) node.textContent = opts.text;
    if (opts.attrs) {
      Object.entries(opts.attrs).forEach(function (entry) {
        if (entry[1] != null && entry[1] !== false) node.setAttribute(entry[0], String(entry[1]));
      });
    }
    (opts.children || []).forEach(function (child) {
      if (child) node.append(child);
    });
    return node;
  }

  function isLink(value) {
    if (typeof value !== "string") return false;
    const v = value.trim();
    if (!v || v === "#") return false;
    return /^(https?:\/\/|mailto:|assets\/|\.\/|\.\.\/)/i.test(v) || v.endsWith(".pdf");
  }

  function externalIcon() {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 16 16");
    svg.setAttribute("width", "14");
    svg.setAttribute("height", "14");
    svg.setAttribute("aria-hidden", "true");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", "M4 12 12 4M6.5 4H12v5.5");
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", "currentColor");
    path.setAttribute("stroke-width", "1.4");
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("stroke-linejoin", "round");
    svg.append(path);
    return svg;
  }

  function textLink(href, label, className, external) {
    const link = el("a", {
      className: className || "",
      text: label,
      attrs: { href: href },
    });
    if (external) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.append(externalIcon());
      link.append(el("span", { className: "sr", text: "(abre em nova aba)" }));
    }
    return link;
  }

  function statusClass(status) {
    const value = (status || "").toLowerCase();
    if (value.includes("desenvolvimento") || value.includes("andamento") || value.includes("estudo")) {
      return "is-wip";
    }
    return "is-ready";
  }

  function levelLabel(level) {
    return level === "estudo" ? "Em aprendizado" : "Usado em projeto";
  }

  function pad(index) {
    return String(index).padStart(2, "0");
  }

  function sectionHead(index, label, heading, id) {
    return [
      el("p", { className: "kicker", text: pad(index) + " — " + label }),
      el(index === 1 ? "h1" : "h2", { attrs: { id: id }, text: heading }),
    ];
  }

  function renderHero() {
    const profile = site.profile;
    const section = document.getElementById("inicio");
    const eyebrow = [profile.course, profile.semester].filter(Boolean).join(" · ");
    const copy = el("div", {
      children: [
        el("p", { className: "kicker", text: "01 — Início" }),
        eyebrow ? el("p", { className: "eyebrow", text: eyebrow }) : null,
        el("h1", { attrs: { id: "titulo-inicio" }, text: site.hero.title }),
        el("p", { className: "lede", text: site.hero.subtitle }),
        el("div", {
          className: "actions",
          children: [
            textLink("#projetos", "Ver projetos", "btn btn-primary", false),
            isLink(site.links.github) ? textLink(site.links.github, "GitHub", "btn btn-ghost", true) : null,
            isLink(site.links.linkedin) ? textLink(site.links.linkedin, "LinkedIn", "btn btn-ghost", true) : null,
          ],
        }),
      ],
    });

    const preview = site.projects.slice(0, 4);
    const list = el("ol", {
      children: preview.map(function (project) {
        return el("li", {
          children: [
            el("a", {
              attrs: { href: "#projeto-" + project.slug },
              children: [
                el("span", { className: "now-name", text: project.name }),
                el("span", { className: "now-status", text: project.status || "Sem status" }),
              ],
            }),
          ],
        });
      }),
    });

    const asideChildren = [el("p", { className: "now-label", text: "Em execução" }), list];
    if (site.projects.length > preview.length) {
      asideChildren.push(textLink("#projetos", "Ver todos os projetos", "more-link", false));
    }

    section.replaceChildren(
      el("div", {
        className: "wrap hero-grid reveal",
        children: [copy, el("aside", { className: "now", attrs: { "aria-label": "Projetos em execução" }, children: asideChildren })],
      })
    );
  }

  function renderAbout() {
    const profile = site.profile;
    const section = document.getElementById("sobre");
    const facts = [
      ["Formação", [profile.course, profile.semester].filter(Boolean).join(", ")],
      ["Instituição", profile.institutionLong || profile.institution],
      ["Período", profile.period],
      ["Método", profile.method],
    ].filter(function (item) {
      return item[1];
    });

    section.replaceChildren(
      el("div", {
        className: "wrap about-grid reveal",
        children: [
          el("div", {
            className: "about-copy",
            children: sectionHead(2, "Sobre", "Sobre", "titulo-sobre").concat(
              (site.about.paragraphs || []).map(function (paragraph) {
                return el("p", { text: paragraph });
              })
            ),
          }),
          el("dl", {
            className: "notes",
            children: facts.map(function (fact) {
              return el("div", {
                children: [el("dt", { text: fact[0] }), el("dd", { text: fact[1] })],
              });
            }),
          }),
        ],
      })
    );
  }

  function renderProjects() {
    const section = document.getElementById("projetos");
    const cards = (site.projects || []).map(function (project, index) {
      const cover = el("div", { className: "project-cover" });
      if (project.cover) {
        cover.append(
          el("img", {
            attrs: {
              src: project.cover,
              alt: project.coverAlt || "",
              width: "640",
              height: "400",
              loading: index === 0 ? "eager" : "lazy",
              decoding: "async",
            },
          })
        );
      } else {
        cover.append(el("div", { className: "cover-fallback", text: "Capa a definir" }));
      }

      const tech = (project.technologies || []).filter(Boolean);
      const actions = [];
      if (isLink(project.codeUrl)) {
        actions.push(textLink(project.codeUrl, "Código", "btn btn-primary", true));
      } else {
        actions.push(
          el("button", {
            className: "btn btn-ghost",
            text: "Código indisponível",
            attrs: { type: "button", disabled: "disabled", title: "Preencha codeUrl em js/site.config.js" },
          })
        );
      }
      if (isLink(project.demoUrl)) {
        actions.push(textLink(project.demoUrl, "Demonstração", "btn btn-ghost", true));
      }

      return el("article", {
        className: "project",
        attrs: { id: "projeto-" + project.slug, "aria-labelledby": "nome-" + project.slug },
        children: [
          cover,
          el("div", {
            children: [
              el("p", { className: "project-index", text: pad(index + 1) }),
              el("div", {
                className: "project-top",
                children: [
                  el("h3", { attrs: { id: "nome-" + project.slug }, text: project.name || "Projeto sem nome" }),
                  el("p", { className: "status " + statusClass(project.status), text: project.status || "Sem status" }),
                ],
              }),
              el("p", { className: "description", text: project.description || "" }),
              project.objective
                ? el("p", {
                    className: "objective",
                    children: [el("span", { text: "Objetivo" }), document.createTextNode(project.objective)],
                  })
                : null,
              tech.length
                ? el("ul", {
                    className: "tech",
                    attrs: { "aria-label": "Tecnologias" },
                    children: tech.map(function (item) {
                      return el("li", { text: item });
                    }),
                  })
                : null,
              el("div", { className: "actions", children: actions }),
            ],
          }),
        ],
      });
    });

    const head = sectionHead(3, "Projetos", "Projetos", "titulo-projetos");
    if (site.projectsIntro) head.push(el("p", { className: "intro", text: site.projectsIntro }));

    section.replaceChildren(
      el("div", {
        className: "wrap reveal",
        children: head.concat([
          el("div", {
            className: "project-list",
            children: cards.length ? cards : [el("p", { text: "Nenhum projeto cadastrado ainda." })],
          }),
        ]),
      })
    );
  }

  function renderSkills() {
    const section = document.getElementById("habilidades");
    const head = sectionHead(4, "Habilidades", "Habilidades", "titulo-habilidades");
    if (site.skillsIntro) head.push(el("p", { className: "intro", text: site.skillsIntro }));

    const legend = el("ul", {
      className: "legend",
      children: [
        el("li", {
          children: [
            el("span", { className: "sq is-projeto", attrs: { "aria-hidden": "true" } }),
            el("span", { text: "Usado em projeto" }),
          ],
        }),
        el("li", {
          children: [
            el("span", { className: "sq", attrs: { "aria-hidden": "true" } }),
            el("span", { text: "Em aprendizado" }),
          ],
        }),
      ],
    });

    const groups = (site.skills || []).map(function (group) {
      return el("section", {
        className: "skill-group",
        attrs: { "aria-label": group.title },
        children: [
          el("h3", { text: group.title }),
          el("ul", {
            className: "skill-list",
            children: (group.items || []).map(function (item) {
              const level = item.level === "estudo" ? "estudo" : "projeto";
              return el("li", {
                children: [
                  el("span", {
                    className: "sq" + (level === "projeto" ? " is-projeto" : ""),
                    attrs: { "aria-hidden": "true" },
                  }),
                  el("span", { text: item.name }),
                  el("span", { className: "sr", text: levelLabel(level) }),
                ],
              });
            }),
          }),
        ],
      });
    });

    section.replaceChildren(
      el("div", {
        className: "wrap reveal",
        children: head.concat([legend, el("div", { className: "skill-grid", children: groups })]),
      })
    );
  }

  function contactRow(key, valueNode) {
    return el("li", {
      children: [el("span", { className: "contact-key", text: key }), valueNode],
    });
  }

  function renderContact() {
    const section = document.getElementById("contato");
    const links = site.links || {};
    const rows = [];

    rows.push(
      contactRow(
        "GitHub",
        isLink(links.github) ? textLink(links.github, displayUrl(links.github), "", true) : el("span", { className: "missing", text: "A definir" })
      )
    );
    rows.push(
      contactRow(
        "LinkedIn",
        isLink(links.linkedin)
          ? textLink(links.linkedin, displayUrl(links.linkedin), "", true)
          : el("span", { className: "missing", text: "A definir" })
      )
    );

    const email = (links.email || "").trim();
    rows.push(
      contactRow(
        "E-mail",
        email.includes("@")
          ? textLink("mailto:" + email, email, "", false)
          : el("span", { className: "missing", text: "A definir" })
      )
    );

    rows.push(
      contactRow(
        "Currículo",
        isLink(links.resume) ? resumeLink(links.resume) : el("span", { className: "missing", text: "A definir" })
      )
    );

    const head = sectionHead(5, "Contato", "Contato", "titulo-contato");
    section.replaceChildren(
      el("div", {
        className: "wrap reveal",
        children: head.concat([el("ul", { className: "contact-list", children: rows })]),
      })
    );
  }

  function resumeLink(url) {
    const external = /^https?:/i.test(url);
    const link = textLink(url, external ? displayUrl(url) : "Abrir currículo", "", external);
    if (!external && url.toLowerCase().endsWith(".pdf")) link.setAttribute("download", "");
    return link;
  }

  function displayUrl(url) {
    return url.replace(/^https?:\/\//i, "").replace(/\/$/, "");
  }

  function renderChrome() {
    const profile = site.profile;
    document.querySelectorAll("[data-brand]").forEach(function (node) {
      node.textContent = profile.givenName || profile.fullName;
    });
    document.querySelectorAll("[data-mark]").forEach(function (node) {
      node.textContent = profile.monogram || "DM";
    });
    const footerName = document.querySelector("[data-footer-name]");
    const footerMeta = document.querySelector("[data-footer-meta]");
    if (footerName) footerName.textContent = profile.fullName || profile.givenName || "";
    if (footerMeta) {
      const bits = [profile.location, String(new Date().getFullYear())].filter(Boolean);
      footerMeta.textContent = bits.join(" · ");
    }
  }

  function applyMeta() {
    const name = site.profile.givenName || site.profile.fullName || "Portfólio";
    document.title = name + " — Portfólio";
    const description = site.hero.subtitle;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogTitle) ogTitle.setAttribute("content", document.title);
    if (ogDesc) ogDesc.setAttribute("content", description);

    if (isLink(site.siteUrl)) {
      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement("link");
        canonical.rel = "canonical";
        document.head.append(canonical);
      }
      canonical.href = site.siteUrl;
    }

    const sameAs = [site.links.github, site.links.linkedin].filter(isLink);
    const data = {
      "@context": "https://schema.org",
      "@type": "Person",
      name: site.profile.fullName,
      jobTitle: "Estudante de " + (site.profile.course || "Sistemas de Informação"),
      sameAs: sameAs,
      knowsAbout: ["Engenharia de software", "Análise de dados", "Machine learning"],
    };
    if (isLink(site.siteUrl)) data.url = site.siteUrl;
    if (site.profile.institutionLong) {
      data.affiliation = { "@type": "CollegeOrUniversity", name: site.profile.institutionLong };
    }
    if (site.profile.location) {
      data.homeLocation = { "@type": "Place", name: site.profile.location };
    }
    if (site.links.email && site.links.email.includes("@")) data.email = site.links.email;

    const script = document.getElementById("structured-data");
    if (script) script.textContent = JSON.stringify(data);
  }

  function initMenu() {
    const button = document.querySelector(".nav-toggle");
    const nav = document.getElementById("menu");
    const label = button.querySelector(".nav-toggle-label");
    if (!button || !nav || !label) return;

    function setOpen(open) {
      nav.classList.toggle("is-open", open);
      button.setAttribute("aria-expanded", String(open));
      label.textContent = open ? "Fechar" : "Menu";
      document.body.classList.toggle("menu-open", open);
    }

    button.addEventListener("click", function () {
      const open = button.getAttribute("aria-expanded") === "true";
      setOpen(!open);
      if (!open) {
        const first = nav.querySelector("a");
        if (first) first.focus();
      }
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false);
    });

    document.addEventListener("click", function (event) {
      if (button.getAttribute("aria-expanded") !== "true") return;
      if (event.target.closest(".site-header")) return;
      setOpen(false);
    });

    document.addEventListener("keydown", function (event) {
      const open = button.getAttribute("aria-expanded") === "true";
      if (!open) return;
      if (event.key === "Escape") {
        setOpen(false);
        button.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const items = [button].concat(Array.from(nav.querySelectorAll("a")));
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 900 && button.getAttribute("aria-expanded") === "true") setOpen(false);
    });
  }

  function initScrollSpy() {
    const links = Array.from(document.querySelectorAll("[data-nav]"));
    const sections = links
      .map(function (link) {
        return document.querySelector(link.getAttribute("href"));
      })
      .filter(function (section, index, list) {
        return section && list.indexOf(section) === index;
      });

    function setCurrent(id) {
      links.forEach(function (link) {
        const active = link.getAttribute("href") === "#" + id;
        if (active) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    }

    if (!("IntersectionObserver" in window)) {
      setCurrent("inicio");
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setCurrent(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  function initReveal() {
    if (reduceMotion) return;
    const nodes = Array.from(document.querySelectorAll(".reveal"));
    if (!("IntersectionObserver" in window)) {
      nodes.forEach(function (node) {
        node.classList.add("is-in");
      });
      return;
    }
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 }
    );
    nodes.forEach(function (node) {
      observer.observe(node);
    });
  }

  function initHeader() {
    const header = document.querySelector(".site-header");
    if (!header) return;
    const onScroll = function () {
      header.classList.toggle("is-stuck", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  renderChrome();
  renderHero();
  renderAbout();
  renderProjects();
  renderSkills();
  renderContact();
  applyMeta();
  initMenu();
  initScrollSpy();
  initReveal();
  initHeader();
})();
