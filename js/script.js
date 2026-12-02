const skillList = document.querySelector(".skill-list");
const sortBtnsBlock = document.querySelector(".skills-sort");
const nav = document.querySelector(".main-nav");
const navBtn = document.querySelector(".nav-btn");

function getComparer(prop) {
  return function (a, b) {
    if (a[prop] < b[prop]) {
      return -1;
    }
    if (a[prop] > b[prop]) {
      return 1;
    }
    return 0;
  };
}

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

   sortMode: null,

  generateList(parentElement) {
    parentElement.innerHTML = "";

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
  sortList(type) {
    if (this.sortMode !== type) {
      if (type === "name") {
        this.data.sort(getComparer("title"));
        console.log("отсортировали данные по имени");
      } else if (type === "level") {
        this.data.sort(getComparer("level"));
        console.log("отсортировали данные по уровню");
      }
      this.sortMode = type;
    } else {
      this.data.reverse();
      console.log("инвертировали порядок сортировки");
    }

    this.generateList(skillList);
  },
};

const menu = {
  open() {
    nav.classList.remove("main-nav_closed");
    navBtn.classList.remove("nav-btn_open");
    navBtn.classList.add("nav-btn_close");
    navBtn.innerHTML = '<span class="visually-hidden">Закрыть меню</span>';
  },
  close() {
    nav.classList.add("main-nav_closed");
    navBtn.classList.remove("nav-btn_close");
    navBtn.classList.add("nav-btn_open");
    navBtn.innerHTML = '<span class="visually-hidden">Открыть меню</span>';
  },
};

skills.generateList(skillList);
menu.close();

sortBtnsBlock.addEventListener("click", (e) => {
  let target = e.target;
  if (target.nodeName === "BUTTON") {
    switch (target.dataset.type) {
      case "name":
        skills.sortList("name");
        break;
      case "level":
        skills.sortList("level");
        break;
      default:
        console.log("неизвестная кнопка");
    }
  }
});

navBtn.addEventListener("click", (e) => {
  if (e.currentTarget.classList.contains("nav-btn_open")) {
    menu.open();
  } else {
    menu.close();
  }
});