const skills = {
  data: [
    {
      title: "HTML",
      level: 70,
      class: "skill-item_html",
      icon: "html.svg",
    },
    {
      title: "CSS",
      level: 80,
      class: "skill-item_css",
      icon: "css.svg",
    },
    {
      title: "Python",
      level: 50,
      class: "skill-item_python",
      icon: "python.svg",
    },
    {
      title: "C++",
      level: 60,
      class: "skill-item_cpp",
      icon: "c++.svg",
    },
    {
      title: "C#",
      level: 65,
      class: "skill-item_csharp",
      icon: "csharp.svg",
    },
    {
      title: "Go",
      level: 40,
      class: "skill-item_golang",
      icon: "golang.svg",
    },
    {
      title: "Figma",
      level: 85,
      class: "skill-item_figma",
      icon: "figma.svg",
    },
    {
      title: "English",
      level: 75,
      class: "skill-item_english",
      icon: "english.svg",
    },
    {
      title: "French",
      level: 30,
      class: "skill-item_france",
      icon: "france.svg",
    },
    {
      title: "Japanese",
      level: 20,
      class: "skill-item_japan",
      icon: "japan.svg",
    },
  ],

  generateList(parentElement) {
    this.data.forEach((skill) => {
      const dt = document.createElement("dt");
      const dd = document.createElement("dd");
      const div = document.createElement("div");

      dt.classList.add("skill-item", skill.class);
      dd.classList.add("skill-level");

      dt.textContent = skill.title;
      div.textContent = `${skill.level}%`;
      div.style.width = `${skill.level}%`;

      dt.style.backgroundImage = `url('img/${skill.icon}')`;

      dd.append(div);
      parentElement.append(dt, dd);
    });
  },
};

const skillList = document.querySelector(".skill-list");
skills.generateList(skillList);