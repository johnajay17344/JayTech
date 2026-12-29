export interface Cardimage {
  src: string
  alt: string
}

export interface IconProps {
  icon: Cardimage
  test: string
}

export interface LinksProps {
  href: string
}

export interface CardProps {
  Image: Cardimage
  title: string
  descriotion: string
  component: IconProps[]
  button: LinksProps
  secondaryButton: LinksProps
}

export const cards: CardProps[] = [
  {
  Image: { src: "/images/unsong.png", alt: " Unsong_music_website" },
  title: "Unsong Music Website",

  descriotion: "Unsong Music is an artist services company dedicated to empowering the next generation of talent. We don’t just distribute music, we provide the tools, strategies, and industry expertise that help independent artists grow, thrive, and build sustainable careers.",

  component: [
    { icon: { src: "/icons/typescript-original.svg", alt: "typescript" }, test: "typescript" },
    { icon: { src: "/icons/nextjs-original.svg", alt: "typescript" }, test: "nextjs" },
    { icon: { src: "/icons/css3-original.svg", alt: "typescript" }, test: "css3" },
    { icon: { src: "/icons/react-original.svg", alt: "typescript" }, test: "react" },
  ],
  button: { href: "https://www.unsongmusic.com/" },
  secondaryButton: { href: "https://github.com/UnsongMusic/frontend-website-v2" },
  },

  {
  Image: { src: "/images/user-auth.png", alt: "user-auth" },
  title: " Authentication REST API",

  descriotion: "A RESTful authentication API built with Node.js, Express, and TypeScript featuring secure user registration and login. Passwords are hashed using bcrypt and sessions are managed with JSON Web Tokens (JWT).User data is stored and managed in MongoDB using Mongoose.",

  component: [
    { icon: { src: "/icons/typescript-original.svg", alt: "typescript" }, test: "typescript" },
    { icon: { src: "/icons/nodejs-original.svg", alt: "nodejs" }, test: "nodejs" },
    { icon: { src: "/icons/express-original.svg", alt: "Express" }, test: "Express" },
    { icon: { src: "/icons/mongodb-original.svg", alt: "mongodb" }, test: "mongodb" },
  ],
    button: { href: "/" },
  secondaryButton: { href: "https://github.com/johnajay17344/loginPage" },
  },



  {
  Image: { src: "/images/urllink_shortener.png", alt: "url-link-shortener" },
  title: "URL Link Shortener",

  descriotion: "A simple URL link shortener built with Node.js, Express, and TypeScript. It allows users to create shortened links for long URLs.",

  component: [
    { icon: { src: "/icons/typescript-original.svg", alt: "typescript" }, test: "typescript" },
    { icon: { src: "/icons/nodejs-original.svg", alt: "nodejs" }, test: "nodejs" },
    { icon: { src: "/icons/express-original.svg", alt: "Express" }, test: "Express" },
    { icon: { src: "/icons/mongodb-original.svg", alt: "mongodb" }, test: "mongodb" },
  ],
    button: { href: "/" },
  secondaryButton: { href: "https://github.com/johnajay17344/url-shortener" },
  },

  {
    Image: { src: "/images/school-results.jpeg", alt: "School_results_app" },
    title: "School Results",

    descriotion: "School Results is a web app that helps schools record exam scores and produce report cards. Teachers enter CA1, CA2 and exam marks only for the classes and subjects they teach, and the system works out totals, grades and class positions. Admins manage classes, subjects, students, staff and teacher assignments, and report cards print straight from the browser.",

    component: [
      { icon: { src: "/icons/typescript-original.svg", alt: "typescript" }, test: "typescript" },
      { icon: { src: "/icons/nextjs-original.svg", alt: "nextjs" }, test: "nextjs" },
      { icon: { src: "/icons/css3-original.svg", alt: "css3" }, test: "css3" },
      { icon: { src: "/icons/react-original.svg", alt: "react" }, test: "react" },
      { icon: { src: "/icons/nodejs-original.svg", alt: "nodejs" }, test: "nodejs" },
      { icon: { src: "/icons/express-original.svg", alt: "express" }, test: "express" },
      { icon: { src: "/icons/sqlite-original.jfif", alt: "sqlite" }, test: "sqlite" },
    ],
    // TODO: replace with the live link once it is deployed
    button: { href: "https://YOUR-LIVE-LINK-HERE" },
    // TODO: replace with your repository link
    secondaryButton: { href: "https://github.com/johnajay17344/school-results-web" },
  },
  {
    Image: { src: "/images/reverse-proxy.jpeg", alt: "Reverse_proxy_architecture" },
    title: "Reverse Proxy Gateway",

    descriotion: "A TypeScript reverse proxy built with Express and http-proxy-middleware to route incoming traffic across multiple backend services (backend_a and backend_b). Each service runs on Node.js and Express with JWT authentication and MySQL persistence, while tsx enables fast TypeScript development.",

    component: [
      { icon: { src: "/icons/typescript-original.svg", alt: "typescript" }, test: "typescript" },
      { icon: { src: "/icons/nodejs-original.svg", alt: "nodejs" }, test: "nodejs" },
      { icon: { src: "/icons/express-original.svg", alt: "express" }, test: "express" },
      { icon: { src: "/icons/mysql-original.svg", alt: "mysql" }, test: "mysql" },
      { icon: { src: "/icons/jwt.svg", alt: "jwt" }, test: "jwt" },
    ],
    // TODO: replace with the live link once it is deployed (or remove if internal/self-hosted)
    button: { href: "https://YOUR-LIVE-LINK-HERE" },
    // TODO: replace with your repository link
    secondaryButton: { href: "https://github.com/johnajay17344/reverse-proxy" },
  },
 ]
