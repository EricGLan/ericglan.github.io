// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-home",
    title: "Home",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "Selected publications in reversed chronological order. For the complete list, please refer to my Google Scholar profile.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-hello-world-the-new-personal-website-has-been-launched-smile",
          title: 'Hello, World! The new personal website has been launched. :smile:',
          description: "",
          section: "News",},{id: "news-excited-to-share-that-two-of-our-papers-on-llm-post-training-and-multi-agent-model-routing-were-accepted-to-neurips-2026-tada",
          title: 'Excited to share that two of our papers, on LLM post-training and multi-agent...',
          description: "",
          section: "News",},{id: "news-excited-to-share-that-two-of-our-papers-on-rl-for-logical-reasoning-and-self-play-for-safety-training-were-accepted-to-iclr-2027-tada",
          title: 'Excited to share that two of our papers, on RL for logical reasoning...',
          description: "",
          section: "News",},{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
