// Titles and summaries as on nrbindustrialbearings.com/Blog.html
export const metadata = { title: 'Blog', description: 'Latest Blogs' };

const posts = [
  [
    "Deep Groove Ball Bearings Manufacturer in India",
    "/images/products/deep-groove-ball.jpg",
    "Most machines don’t fail suddenly without a reason. They start with small signals—slight vibration..."
  ],
  [
    "Deep Groove vs Roller Bearings Differences",
    "/images/products/cylindrical-roller.jpg",
    "Understand the real reasons behind bearing failures and how to avoid downtime."
  ],
  [
    "Deep Groove vs Roller Bearings: Key Differences",
    "/images/products/spherical-roller.jpg",
    "A practical comparison to help you choose the right type for your application."
  ],
  [
    "Importance of Lubrication in Bearing Life",
    "/images/products/needle-roller.jpg",
    "Proper lubrication can significantly extend bearing performance and lifespan."
  ],
  [
    "How Indian Conditions Affect Bearing Performance",
    "/images/products/taper-roller.jpg",
    "Dust, heat, and moisture challenges in real industrial environments."
  ],
  [
    "Signs Your Bearing Needs Replacement",
    "/images/products/angular-contact-ball.jpg",
    "Early warning signs like vibration, noise, and overheating explained."
  ]
];

export default function BlogPage() {
  return (
    <section className="page-top"><div className="wrap">
      <h1 className="t" style={{ marginBottom: 32 }}>Latest Blogs</h1>
      <div className="grid g3">
        {posts.map(([title, image, text]) => (
          <article className="blog-card" key={title}>
            <img src={image} alt={title} />
            <h2>{title}</h2>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </div></section>
  );
}
