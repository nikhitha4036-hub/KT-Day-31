import "./Blog.css";
const posts = [
  [
    "Career clarity",
    "The quiet power of being easy to understand",
    "A better professional story begins with a simple question: what do you want people to remember?",
    "06.03.2026",
  ],
  [
    "Community",
    "Building a network before you need one",
    "Thoughtful connection is a practice, not a transaction. Here is where I start.",
    "05.06.2026",
  ],
  [
    "Leadership",
    "Three notes from a more generous meeting",
    "Small changes to how we gather can make the work feel more human and more useful.",
    "05.07.2026",
  ],
];
function Blog() {
  return (
    <div className="blog page-wrap">
      <header className="blog-head">
        <p className="eyebrow">Notes on work</p>
        <h1>Ideas for building a career with more direction.</h1>
        <p>
          Observations from the intersection of communication, growth, and the
          everyday work of becoming known for something.
        </p>
      </header>
      <section className="post-list">
        {posts.map(([tag, title, body, date], i) => (
          <article key={title} className={i === 0 ? "feature-post" : ""}>
            <div>
              <span>{tag}</span>
              <time>{date}</time>
            </div>
            <h2>{title}</h2>
            <p>{body}</p>
            <a href="#read">
              Read article <b>→</b>
            </a>
          </article>
        ))}
      </section>
    </div>
  );
}
export default Blog;
