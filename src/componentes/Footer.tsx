const Footer = () => {
  return (
    <footer className="py-2">
      <div className="site-shell flex flex-wrap justify-center text-primary w-fit gap-2 sm:gap-5 items-center mt-2">
        <a
          href="https://wa.me/5511916854747"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col hover:scale-105 transition-transform duration-200 items-center p-2 sm:p-3"
        >
          <svg
            className="h-10 w-10"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9" />
            <path d="M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1" />
          </svg>
          <p className="text-primary text-lg">WhatsApp</p>
        </a>

        <a
          href="https://www.instagram.com/prof.faustoramos/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col hover:scale-105 transition-transform duration-200 items-center p-2 sm:p-3"
        >
          <svg
            className="h-10 w-10"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4 8a4 4 0 0 1 4 -4h8a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4h-8a4 4 0 0 1 -4 -4z" />
            <path d="M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />
            <path d="M16.5 7.5v.01" />
          </svg>
          <p className="text-primary text-lg">Instagram</p>
        </a>

        <a
          href="https://www.linkedin.com/in/fausto-ramos-dos-santos-38825619b/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col hover:scale-105 transition-transform duration-200 items-center p-2 sm:p-3"
        >
          <svg
            className="h-10 w-10"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M8 11v5" />
            <path d="M8 8v.01" />
            <path d="M12 16v-5" />
            <path d="M16 16v-3a2 2 0 1 0 -4 0" />
            <path d="M3 7a4 4 0 0 1 4 -4h10a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-10a4 4 0 0 1 -4 -4z" />
          </svg>
          <p className="text-primary text-lg">Linkedin</p>
        </a>
      </div>
    </footer>
  );
};

export default Footer;
