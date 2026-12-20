# 💻 Project & Portfolio II

# Project Name: WDP2 Portfolio Project

### Brandon Carter

🆔 &nbsp; 0005454448

📪 &nbsp; brcarter1@student.fullsail.edu

![Degree Program](https://img.shields.io/badge/Degree-Web%20Development-orange?logo=gnometerminal)
<br>
![Project Portfolio II](https://img.shields.io/badge/Class-Project%20and%20Portfolio%20II-orange?logo=react)

<br>

## 📢 &nbsp; Milestone Check-Ins

Each week I will summarize my milestone activity and progress by writing a stand-up. A stand-up is meant to be a succinct update on how things are going.  
Use the prompts below as a guide on what to write about.  
For each Milestone #2-4, you should use all 4 icons.

⚙️ Overview - What I worked on this past week
<br>
🌵 Challenges - What problems did I have & how I'm addressing them
<br>
🏆 Accomplishments - What is something I "leveled up" on this week
<br>
🔮 Next Steps - What I plan to prioritize and do next

<br>

### Milestone 1

For this milestone you will have created a wireframe prototype in Figma.  
Post your link here, so you have easy access to it.

- Figma Link
  https://www.figma.com/design/diGInsdzVOasKvMg56HUXI/MOVIE-APP?node-id=1-4&t=A0f4qeHPEVp2rrce-1

<br>

### Milestone 2

⚙️ Overview - Overview - This week, I set up the foundational React application for Luminary+ using Vite. I implemented React Router to handle navigation between the Dashboard and the Movie Details page. I also integrated the TMDB API using Axios to fetch live movie data, replacing placeholder content with real movie posters, titles, and backdrops.
<br>
🌵 Challenges - One of the main challenges was dealing with the TMDB API structure, specifically figuring out how to fetch related data like movie collections (trilogies) without making too many API calls. I solved this by hardcoding specific collection IDs and fetching them efficiently using Promise.all. Another challenge was getting the CSS styling for the "Trilogies" stacked cards to work correctly, which required careful use of absolute positioning and z-index.
<br>
🏆 Accomplishments - I successfully built a functioning, dynamic Dashboard that looks visually close to my Figma prototype. I leveled up my skills in handling asynchronous data with Axios, managing complex state (handling multiple API calls for different rows), and creating advanced CSS hover effects (the expanding hero posters and stacked trilogy cards)
<br>
🔮 Next Steps - For the next milestone, I plan to complete the Search functionality so users can search the TMDB database. I will also implement the Details page to show cast, trailers, and related movies. Finally, I need to add Local Storage to save a user's "Watchlist" so the data persists between sessions. I also want everythng to work as it should like a live website..

<br>

-Project Link: https://github.com/CarterBrandon-FS/luminaryplus/tree/Carter_Brandon_Milestone2

Please discuss the following:

#### Page #1

- Name: Dashboard(Landing/Home)
- Purpose: The main landing page where users can browse movies grouped by categories like Trending, Top 10, Action, and Trilogies. It also features a dynamic hero banner with a scrolling movie poster carousel.

#### Page #2

- Name: Movie Details(In Progress)
- Purpose: Displays comprehensive information about a selected movie, including a backdrop image, poster, release year, rating, overview, cast list, and video trailers. It also shows a row of suggested similar movies.

#### Page #3

- Name: Search(In Progress)
- Purpose: Will allow users to search for specific movies by title using a text input. The results will display in a grid format similar to the dashboard rows.

#### Page #4

- Name: User / Setting (in Progress)
- Purpose: Will display the user's saved "Watchlist" and allow them to manage their account preferences and app settings.

#### Page #5

- Name: Subscription (in Progress)
  -Purpose: Will allow users to pick the subscription of their choice to become a member of Luminary+ and receive benefits associated with it. Actual Subscribing is just for show at the moment but it does resemble a full experience of a valid streaming service page.

#### Remember that creating a project board, issues, and milestones is 50% of your grade!

If you are having trouble, contact your instructor ASAP, you might need to be part of the ePortoflio group to have better access.

<br>

### Milestone 3

⚙️ Overview - This week I built the core functional pages of the application, including the Settings page (with Account, FAQ, and Support components), the Subscription page, and the Search page. I also set up the dynamic routing for TV shows and Movies.
<br>
🌵 Challenges - A major challenge was handling the TMDB API differences between Movies and TV shows. I solved this by creating a separate `TVDetails` component to ensure clicking a TV show didn't crash the movie details page. I also fixed CSS clipping issues on the movie rows when hovering, which required adjusting the padding on the scroll containers.
<br>
🏆 Accomplishments - I successfully implemented a custom horizontal scrolling hook (`useHorizontalScroll`) for the movie rows, a dynamic Navbar dropdown that updates based on the URL, and a notification bell popup. I also ensured all Footer links correctly route to their respective pages.
<br>
🔮 Next Steps - For Milestone 4, I plan to implement Local Storage for the Watchlist feature, add final styling polish, and ensure the app is fully responsive on mobile devices.

<br>

Please discuss the following:

#### API

- **API:** [The Movie Database (TMDB) API](https://developer.themoviedb.org/docs)
- **Why I chose it:** TMDB provides movie and TV data that fits the purpose of this app.
- **Where I use it:** The API helper is in `src/utils/tmdb.jsx`. The pages use its functions to request trending, detail, search, and related title data.

#### 1st Library

- **Library:** [Axios](https://axios-http.com/)
- **Why I chose it:** Axios makes it easier to send requests to TMDB and read the JSON response.
- **Where I use it:** `src/utils/tmdb.jsx` creates the Axios client and defines the TMDB request functions.

#### 2nd Library

- **Library:** [React Icons](https://react-icons.github.io/react-icons/)
- **Why I chose it:** React Icons provides icons that I can use in the navigation and page controls.
- **Where I use it:** React Icon components are imported in files such as `src/components/Navbar.jsx` and the Settings components.

#### Persistent Data

I will use browser Local Storage to save the user's watchlist so saved movies remain after a page refresh. **Status: In Progress** (I have built the UI toggle on the Details page and will connect it to Local Storage in Milestone 4).

I am choosing Local Storage for this feature, so the app does not currently need a MongoDB database. I will make sure the project runs without NPM errors or warnings.

<br>

### Milestone 4

⚙️ Overview - This final week I will focus on making sure links work. I will also be testing the functionality to make sure everything is working as expected, and there are no bugs or errors to be found. Adding finialized finishes to it.
<br>
🌵 Challenges - My biggest struggles this week were related to navigation and user experience. First, I had a hard time getting the Footer links (Terms of Use, Privacy Policy, Cookie Policy) to actually route to their intended pages, which required me to restructure how my routes were set up in `App.jsx`. Second, when clicking a link to go to a new page, the browser would keep the user scrolled halfway down the screen instead of jumping to the top. I had to research and implement a `ScrollToTop` component to fix this.
<br>
🏆 Accomplishments - I successfully completed the Luminary+ application. It looks visually appealing, pulls real data from TMDB, handles routing flawlessly, and has a clean, error-free build. I am proud of the final result.
<br>
🔮 Next Steps - Moving forward, I plan to continue learning React and eventually connect a real backend (like Node.js and MongoDB) to Luminary+ or similar future projects so users can create real accounts and save their watchlists permanently to a database.

<br>

Please discuss the following:

#### Changes

- Since Milestone 3, I added hover effects to the movie cards (a slight scale-up animation) and ensured the Navbar and Footer persist globally across all pages so the footer stays at the bottom even on short pages.
- Added full Login and Signup pages (`/login`, `/signup`) and linked the Navbar Sign Up and Login buttons to them.
- Added a dynamic Genres page (`/genres/:mediaType`) and routed all Footer links (Terms, Privacy, Cookies, Refund Policy, etc.) to real pages.
- Added a `ScrollToTop` component so navigating between pages resets scroll position.
- Fixed the TMDB token configuration so the app loads live movie data reliably in any environment.

#### Styling

- **Framework/Library chosen:** Custom CSS (hand-written stylesheets using CSS Grid and Flexbox), with React Icons for iconography and Google Fonts (Roboto).
- **Why I chose it:** Writing custom CSS gave me full control over the dark streaming-service theme and custom animations (hero carousel, expanding posters, stacked trilogy cards) without fighting a component library's defaults. It keeps the bundle small and let me match my Figma prototype closely.
- For the theme, I used a custom dark mode with a brand cyan color (#00d2ff) and dedicated stylesheets (Dashboard.css, Navbar.css, Footer.css, Auth.css, Genres.css, etc.) to keep styling organized and scalable.

#### Link To Overview Video

- Once it is created, put the link to your overview video of your site here.

<br>
<br>
<hr/>

# Project Overview

### Your project will use the MERN Tech Stack and must include the following:

- A Git Repo, with a master, dev, and milestone branches
- Readme File that explains your project and tracks your milestones
- A React Front End
- React Routing with _at least_ 4 different views/pages
  - Dashboard/Main
  - User/Settings
  - Search
  - Detail Page
    -Subscription Page
- Node/Express Backend
- Local Storage for persistent data
- Connect to at least 1 free API
- The project must use at least 2 different libraries, not including React itself
  - One of these libraries you will create a tutorial for in Exercise 01
- It should look visually appealing and must be easy for the end-user to use and understand. You may use Tailwind or any other front-end library/framework.

**Milestone #1 (Due: Monday of Week 2)**

- Decide on your topic and theme for your project.
  - Check out the Free API sites for some ideas of an API that you can utilize
    - [Apipheny](https://apipheny.io/free-api/)
    - [Mixed Analytics](https://mixedanalytics.com/blog/list-actually-free-open-no-auth-needed-apis/)
    - [I Am Sajan](https://iamsajan.com/free-api-without-an-api-key/)
- Functional Spec that explains the scope of the work and the deadlines that must be met.
- Create a Wireframe Prototype in Figma that will help non-tech people understand your idea.
  - Keep in mind that a lot of your bosses will need only high-level concepts and will not be concerned with the actual code. The code is your job.

**Milestone #2 **(Due: Monday of Week 3)\*\*\*\*

- Create your Git Repo using the provided link, which will clone over a blank repo.
- Start to code your project.
  - I will not give you a step-by-step guide for this.
  - At this point, you must use your skills and build it out yourself.
- Along the way, if you get stuck, you may reach out to the lab assistants, but remember this is YOUR portfolio project, and troubleshooting your own code is a part of this process.
- By Milestone #2, I am going to be checking that you have a React app that can compile without error and that you have your navigation up and running.

**Milestone #3 **(Due: Monday of Week 4)\*\*\*\*

- By this point, you should have a functional prototype of your project. It might not look pretty yet, but that is what the final week is for.
- Your Git Repo should have a number of significant commits pushed to it.

**Milestone #4 **(Due: Sunday of Week 4)\*\*\*\*

- Your completed project will be due.
- You must create a (3 to 10) minute long video that goes through your project, what you did this month, and the technologies that you used to get it working.
  - Remember it is your job to sell your work and really show it off.
