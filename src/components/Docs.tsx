// images served from public/img

export default function Docs() {
  return (
    <>
      <svg className="icon" role="presentation" aria-hidden="true">
        <use href="/icons.svg#documentation-icon"></use>
      </svg>
      <h2>Documentation</h2>
      <p>Your questions, answered</p>
      <ul>
        <li>
          <a href="https://vite.dev/" target="_blank">
            <img className="logo" src="/img/vite.svg" alt="" />
            Explore Vite
          </a>
        </li>
        <li>
          <a href="https://react.dev/" target="_blank">
            <img className="button-icon" src="/img/react.svg" alt="" />
            Learn more
          </a>
        </li>
      </ul>
    </>
  );
}
